"""
Truong Hoc Khai Tam · Inner Compass — Backend
FastAPI + Motor (MongoDB) + JWT admin auth.
"""
from fastapi import FastAPI, APIRouter, HTTPException, Depends, status, Query
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.responses import StreamingResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import io
import csv
import logging
import re
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional, Literal
import uuid
from datetime import datetime, timezone, timedelta
import jwt
import bcrypt


# -------------------- Setup --------------------
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

JWT_SECRET = os.environ.get('JWT_SECRET', 'inner-compass-dev-secret-change-in-prod')
JWT_ALG = 'HS256'
JWT_TTL_HOURS = 24 * 7  # 7 days

ADMIN_EMAIL = os.environ.get('ADMIN_EMAIL', 'admin@innercompass.edu').lower().strip()
ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', 'InnerCompass2026!')

app = FastAPI(title="Inner Compass API")
api_router = APIRouter(prefix="/api")
security = HTTPBearer(auto_error=False)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


# -------------------- Utilities --------------------
def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def new_id() -> str:
    return str(uuid.uuid4())


def serialize_doc(doc):
    """Recursively strip _id and convert datetimes to iso for return."""
    if isinstance(doc, list):
        return [serialize_doc(d) for d in doc]
    if not isinstance(doc, dict):
        if isinstance(doc, datetime):
            return doc.isoformat()
        return doc
    out = {}
    for k, v in doc.items():
        if k == '_id':
            continue
        if isinstance(v, datetime):
            out[k] = v.isoformat()
        elif isinstance(v, dict):
            out[k] = serialize_doc(v)
        elif isinstance(v, list):
            out[k] = [serialize_doc(x) for x in v]
        else:
            out[k] = v
    return out


def hash_password(pw: str) -> str:
    return bcrypt.hashpw(pw.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')


def verify_password(pw: str, pw_hash: str) -> bool:
    try:
        return bcrypt.checkpw(pw.encode('utf-8'), pw_hash.encode('utf-8'))
    except Exception:
        return False


def create_access_token(payload: dict) -> str:
    data = payload.copy()
    data.update({
        'iat': datetime.now(timezone.utc),
        'exp': datetime.now(timezone.utc) + timedelta(hours=JWT_TTL_HOURS),
    })
    return jwt.encode(data, JWT_SECRET, algorithm=JWT_ALG)


def decode_access_token(token: str) -> dict:
    try:
        return jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALG])
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")


async def require_admin(credentials: Optional[HTTPAuthorizationCredentials] = Depends(security)) -> dict:
    if credentials is None or not credentials.credentials:
        raise HTTPException(status_code=401, detail="Not authenticated")
    payload = decode_access_token(credentials.credentials)
    if payload.get('role') != 'admin':
        raise HTTPException(status_code=403, detail="Admin only")
    return payload


def slugify(text: str) -> str:
    text = text.lower().strip()
    text = re.sub(r'[^a-z0-9\s-]', '', text)
    text = re.sub(r'\s+', '-', text)
    text = re.sub(r'-+', '-', text).strip('-')
    return text or str(uuid.uuid4())[:8]


# -------------------- Models --------------------
class WaitlistIn(BaseModel):
    model_config = ConfigDict(extra='ignore')
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    motivation: Optional[str] = Field(default='', max_length=2000)
    source: Optional[str] = Field(default='', max_length=200)


class CoachApplicationIn(BaseModel):
    model_config = ConfigDict(extra='ignore')
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    background: str = Field(min_length=1, max_length=3000)
    specialties: Optional[str] = Field(default='', max_length=500)
    links: Optional[str] = Field(default='', max_length=500)
    why: Optional[str] = Field(default='', max_length=3000)


class ContactIn(BaseModel):
    model_config = ConfigDict(extra='ignore')
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    message: str = Field(min_length=1, max_length=5000)
    subject: Optional[str] = Field(default='', max_length=200)


class NewsletterIn(BaseModel):
    model_config = ConfigDict(extra='ignore')
    email: EmailStr
    source: Optional[str] = Field(default='', max_length=200)


class LoginIn(BaseModel):
    email: EmailStr
    password: str


class JournalPostIn(BaseModel):
    model_config = ConfigDict(extra='ignore')
    title: str = Field(min_length=1, max_length=240)
    slug: Optional[str] = Field(default=None, max_length=240)
    kind: Literal['essay', 'podcast', 'note'] = 'essay'
    excerpt: str = Field(default='', max_length=500)
    body: str = Field(default='')
    cover_url: Optional[str] = Field(default='', max_length=1000)
    author: Optional[str] = Field(default='Inner Compass', max_length=120)
    read_minutes: Optional[int] = Field(default=4, ge=1, le=120)
    published: bool = True
    tags: Optional[List[str]] = Field(default_factory=list)


class CoachIn(BaseModel):
    model_config = ConfigDict(extra='ignore')
    name: str = Field(min_length=1, max_length=120)
    title: str = Field(default='', max_length=200)
    initials: Optional[str] = Field(default=None, max_length=4)
    specialties: List[str] = Field(default_factory=list)
    languages: List[str] = Field(default_factory=lambda: ['English'])
    approach: str = Field(default='', max_length=800)
    bio: str = Field(default='', max_length=3000)
    city: Optional[str] = Field(default='', max_length=120)
    link: Optional[str] = Field(default='', max_length=500)
    active: bool = True


# -------------------- Public: Forms --------------------
@api_router.get("/")
async def root():
    return {"service": "inner-compass-api", "status": "ok"}


@api_router.get("/health")
async def health():
    try:
        await db.command('ping')
        return {"status": "ok", "db": "connected", "time": now_iso()}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"db error: {e}")


@api_router.post("/forms/waitlist")
async def submit_waitlist(payload: WaitlistIn):
    doc = {
        'id': new_id(),
        'type': 'waitlist',
        **payload.model_dump(),
        'reviewed': False,
        'created_at': now_iso(),
    }
    await db.waitlist_submissions.insert_one(doc)
    return {"ok": True, "id": doc['id'], "message": "You're on the list. We'll write when the first cohort note is ready."}


@api_router.post("/forms/coach-application")
async def submit_coach_application(payload: CoachApplicationIn):
    doc = {
        'id': new_id(),
        'type': 'coach_application',
        **payload.model_dump(),
        'reviewed': False,
        'created_at': now_iso(),
    }
    await db.coach_applications.insert_one(doc)
    return {"ok": True, "id": doc['id'], "message": "Received. We read every application ourselves — expect a reply within 10 days."}


@api_router.post("/forms/contact")
async def submit_contact(payload: ContactIn):
    doc = {
        'id': new_id(),
        'type': 'contact',
        **payload.model_dump(),
        'reviewed': False,
        'created_at': now_iso(),
    }
    await db.contact_messages.insert_one(doc)
    return {"ok": True, "id": doc['id'], "message": "Message received. We'll get back to you."}


@api_router.post("/forms/newsletter")
async def submit_newsletter(payload: NewsletterIn):
    # upsert so duplicates don't pile up
    email = payload.email.lower().strip()
    existing = await db.newsletter_subscribers.find_one({'email': email})
    if existing:
        return {"ok": True, "id": existing['id'], "message": "You're already subscribed.", "duplicate": True}
    doc = {
        'id': new_id(),
        'type': 'newsletter',
        'email': email,
        'source': payload.source or '',
        'reviewed': False,
        'created_at': now_iso(),
    }
    await db.newsletter_subscribers.insert_one(doc)
    return {"ok": True, "id": doc['id'], "message": "Subscribed. Essays land every other Sunday."}


# -------------------- Public: Journal --------------------
@api_router.get("/journal")
async def list_published_posts(kind: Optional[str] = None, q: Optional[str] = None, limit: int = 50):
    query = {'published': True}
    if kind and kind != 'all':
        query['kind'] = kind
    if q:
        query['$or'] = [
            {'title': {'$regex': q, '$options': 'i'}},
            {'excerpt': {'$regex': q, '$options': 'i'}},
            {'body': {'$regex': q, '$options': 'i'}},
        ]
    cursor = db.journal_posts.find(query, {'_id': 0}).sort('created_at', -1).limit(limit)
    posts = await cursor.to_list(limit)
    return serialize_doc(posts)


@api_router.get("/journal/{slug}")
async def get_post_by_slug(slug: str):
    post = await db.journal_posts.find_one({'slug': slug, 'published': True}, {'_id': 0})
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    return serialize_doc(post)


# -------------------- Public: Coaches --------------------
@api_router.get("/coaches")
async def list_active_coaches():
    cursor = db.coaches.find({'active': True}, {'_id': 0}).sort('created_at', 1)
    coaches = await cursor.to_list(200)
    return serialize_doc(coaches)


# -------------------- Admin: Auth --------------------
@api_router.post("/admin/login")
async def admin_login(payload: LoginIn):
    email = payload.email.lower().strip()
    user = await db.admin_users.find_one({'email': email}, {'_id': 0})
    if not user or not verify_password(payload.password, user['password_hash']):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    token = create_access_token({'sub': user['id'], 'email': email, 'role': 'admin'})
    return {"ok": True, "token": token, "user": {"email": email, "name": user.get('name', 'Admin')}}


@api_router.get("/admin/me")
async def admin_me(admin=Depends(require_admin)):
    return {"email": admin.get('email'), "role": admin.get('role')}


# -------------------- Admin: Dashboard + Inbox --------------------
@api_router.get("/admin/stats")
async def admin_stats(admin=Depends(require_admin)):
    waitlist_total = await db.waitlist_submissions.count_documents({})
    waitlist_new = await db.waitlist_submissions.count_documents({'reviewed': False})
    coach_total = await db.coach_applications.count_documents({})
    coach_new = await db.coach_applications.count_documents({'reviewed': False})
    contact_total = await db.contact_messages.count_documents({})
    contact_new = await db.contact_messages.count_documents({'reviewed': False})
    news_total = await db.newsletter_subscribers.count_documents({})
    posts_total = await db.journal_posts.count_documents({})
    posts_published = await db.journal_posts.count_documents({'published': True})
    coaches_total = await db.coaches.count_documents({})
    coaches_active = await db.coaches.count_documents({'active': True})
    return {
        'waitlist': {'total': waitlist_total, 'new': waitlist_new},
        'coach_applications': {'total': coach_total, 'new': coach_new},
        'contact': {'total': contact_total, 'new': contact_new},
        'newsletter': {'total': news_total},
        'journal': {'total': posts_total, 'published': posts_published},
        'coaches': {'total': coaches_total, 'active': coaches_active},
    }


INBOX_COLLECTIONS = {
    'waitlist': 'waitlist_submissions',
    'coach-applications': 'coach_applications',
    'contact': 'contact_messages',
    'newsletter': 'newsletter_subscribers',
}


@api_router.get("/admin/inbox/{kind}")
async def admin_inbox_list(kind: str, q: Optional[str] = None, reviewed: Optional[str] = None,
                            admin=Depends(require_admin)):
    if kind not in INBOX_COLLECTIONS:
        raise HTTPException(status_code=404, detail="Unknown inbox")
    col = db[INBOX_COLLECTIONS[kind]]
    query: dict = {}
    if reviewed == 'true':
        query['reviewed'] = True
    elif reviewed == 'false':
        query['reviewed'] = False
    if q:
        query['$or'] = [
            {'name': {'$regex': q, '$options': 'i'}},
            {'email': {'$regex': q, '$options': 'i'}},
            {'message': {'$regex': q, '$options': 'i'}},
            {'motivation': {'$regex': q, '$options': 'i'}},
            {'background': {'$regex': q, '$options': 'i'}},
        ]
    cursor = col.find(query, {'_id': 0}).sort('created_at', -1).limit(500)
    items = await cursor.to_list(500)
    return serialize_doc(items)


@api_router.post("/admin/inbox/{kind}/{item_id}/review")
async def admin_inbox_review(kind: str, item_id: str, body: dict, admin=Depends(require_admin)):
    if kind not in INBOX_COLLECTIONS:
        raise HTTPException(status_code=404, detail="Unknown inbox")
    reviewed = bool(body.get('reviewed', True))
    col = db[INBOX_COLLECTIONS[kind]]
    res = await col.update_one({'id': item_id}, {'$set': {'reviewed': reviewed, 'reviewed_at': now_iso()}})
    if res.matched_count == 0:
        raise HTTPException(status_code=404, detail="Item not found")
    return {"ok": True}


@api_router.delete("/admin/inbox/{kind}/{item_id}")
async def admin_inbox_delete(kind: str, item_id: str, admin=Depends(require_admin)):
    if kind not in INBOX_COLLECTIONS:
        raise HTTPException(status_code=404, detail="Unknown inbox")
    col = db[INBOX_COLLECTIONS[kind]]
    res = await col.delete_one({'id': item_id})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Item not found")
    return {"ok": True}


@api_router.get("/admin/inbox/{kind}/export.csv")
async def admin_inbox_export(kind: str, admin=Depends(require_admin)):
    if kind not in INBOX_COLLECTIONS:
        raise HTTPException(status_code=404, detail="Unknown inbox")
    col = db[INBOX_COLLECTIONS[kind]]
    items = await col.find({}, {'_id': 0}).sort('created_at', -1).to_list(10000)
    if not items:
        items = [{}]
    keys = sorted({k for it in items for k in it.keys()})
    buf = io.StringIO()
    writer = csv.DictWriter(buf, fieldnames=keys, extrasaction='ignore')
    writer.writeheader()
    for it in items:
        writer.writerow(it)
    buf.seek(0)
    return StreamingResponse(
        iter([buf.getvalue()]),
        media_type='text/csv',
        headers={'Content-Disposition': f'attachment; filename="{kind}-export.csv"'},
    )


# -------------------- Admin: Journal CMS --------------------
@api_router.get("/admin/journal")
async def admin_list_posts(admin=Depends(require_admin)):
    cursor = db.journal_posts.find({}, {'_id': 0}).sort('created_at', -1)
    items = await cursor.to_list(500)
    return serialize_doc(items)


@api_router.get("/admin/journal/{post_id}")
async def admin_get_post(post_id: str, admin=Depends(require_admin)):
    post = await db.journal_posts.find_one({'id': post_id}, {'_id': 0})
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    return serialize_doc(post)


@api_router.post("/admin/journal")
async def admin_create_post(payload: JournalPostIn, admin=Depends(require_admin)):
    slug = payload.slug.strip() if payload.slug else slugify(payload.title)
    # ensure unique slug
    exists = await db.journal_posts.find_one({'slug': slug})
    if exists:
        slug = f"{slug}-{new_id()[:6]}"
    doc = {
        'id': new_id(),
        'slug': slug,
        'title': payload.title.strip(),
        'kind': payload.kind,
        'excerpt': payload.excerpt,
        'body': payload.body,
        'cover_url': payload.cover_url or '',
        'author': payload.author or 'Inner Compass',
        'read_minutes': payload.read_minutes or 4,
        'published': bool(payload.published),
        'tags': payload.tags or [],
        'created_at': now_iso(),
        'updated_at': now_iso(),
    }
    await db.journal_posts.insert_one(doc)
    return serialize_doc(doc)


@api_router.put("/admin/journal/{post_id}")
async def admin_update_post(post_id: str, payload: JournalPostIn, admin=Depends(require_admin)):
    existing = await db.journal_posts.find_one({'id': post_id})
    if not existing:
        raise HTTPException(status_code=404, detail="Post not found")
    slug = payload.slug.strip() if payload.slug else existing['slug']
    if slug != existing['slug']:
        dup = await db.journal_posts.find_one({'slug': slug, 'id': {'$ne': post_id}})
        if dup:
            slug = f"{slug}-{new_id()[:6]}"
    update = {
        'slug': slug,
        'title': payload.title.strip(),
        'kind': payload.kind,
        'excerpt': payload.excerpt,
        'body': payload.body,
        'cover_url': payload.cover_url or '',
        'author': payload.author or 'Inner Compass',
        'read_minutes': payload.read_minutes or 4,
        'published': bool(payload.published),
        'tags': payload.tags or [],
        'updated_at': now_iso(),
    }
    await db.journal_posts.update_one({'id': post_id}, {'$set': update})
    merged = {**existing, **update}
    return serialize_doc(merged)


@api_router.delete("/admin/journal/{post_id}")
async def admin_delete_post(post_id: str, admin=Depends(require_admin)):
    res = await db.journal_posts.delete_one({'id': post_id})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Post not found")
    return {"ok": True}


# -------------------- Admin: Coach management --------------------
@api_router.get("/admin/coaches")
async def admin_list_coaches(admin=Depends(require_admin)):
    cursor = db.coaches.find({}, {'_id': 0}).sort('created_at', 1)
    items = await cursor.to_list(500)
    return serialize_doc(items)


@api_router.post("/admin/coaches")
async def admin_create_coach(payload: CoachIn, admin=Depends(require_admin)):
    initials = payload.initials or ''.join([w[0].upper() for w in payload.name.split()[:2]]) or 'IC'
    doc = {
        'id': new_id(),
        'name': payload.name.strip(),
        'title': payload.title,
        'initials': initials[:3],
        'specialties': payload.specialties,
        'languages': payload.languages,
        'approach': payload.approach,
        'bio': payload.bio,
        'city': payload.city,
        'link': payload.link,
        'active': bool(payload.active),
        'created_at': now_iso(),
        'updated_at': now_iso(),
    }
    await db.coaches.insert_one(doc)
    return serialize_doc(doc)


@api_router.put("/admin/coaches/{coach_id}")
async def admin_update_coach(coach_id: str, payload: CoachIn, admin=Depends(require_admin)):
    existing = await db.coaches.find_one({'id': coach_id})
    if not existing:
        raise HTTPException(status_code=404, detail="Coach not found")
    initials = payload.initials or ''.join([w[0].upper() for w in payload.name.split()[:2]]) or 'IC'
    update = {
        'name': payload.name.strip(),
        'title': payload.title,
        'initials': initials[:3],
        'specialties': payload.specialties,
        'languages': payload.languages,
        'approach': payload.approach,
        'bio': payload.bio,
        'city': payload.city,
        'link': payload.link,
        'active': bool(payload.active),
        'updated_at': now_iso(),
    }
    await db.coaches.update_one({'id': coach_id}, {'$set': update})
    merged = {**existing, **update}
    return serialize_doc(merged)


@api_router.delete("/admin/coaches/{coach_id}")
async def admin_delete_coach(coach_id: str, admin=Depends(require_admin)):
    res = await db.coaches.delete_one({'id': coach_id})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Coach not found")
    return {"ok": True}


# -------------------- Seed --------------------
SAMPLE_POSTS = [
    {
        'title': 'Four pillars, one practice',
        'slug': 'four-pillars-one-practice',
        'kind': 'essay',
        'excerpt': 'A short note on why Inner Compass teaches emotional intelligence, inner work, coaching, and craft as one curriculum — not four.',
        'body': (
            "Most schools split inner work from outer craft. One room teaches mindfulness. Another teaches startups. The people who grow up between 18 and 30 are told to pick a side.\n\n"
            "We think that split is the problem.\n\n"
            "Emotional intelligence without a practice becomes performance. Coaching without craft becomes advice. Craft without inner work becomes burnout by 29.\n\n"
            "So the four pillars are one practice: notice what's happening inside you, name it clearly, choose a response, and make something real with what you learned. Four moves. One loop. You'll walk this loop a thousand times.\n\n"
            "That's what a school is — a room where ordinary people can walk the same loop until it becomes theirs."
        ),
        'read_minutes': 3,
        'tags': ['method', 'founding-notes'],
        'published': True,
    },
    {
        'title': 'Against the best-self industry',
        'slug': 'against-the-best-self-industry',
        'kind': 'essay',
        'excerpt': 'Why we avoid the word transformation, and what we reach for instead.',
        'body': (
            "The self-help industry promises transformation. Inner Compass does not.\n\n"
            "Transformation implies a before and after. A clean arc. A finished person. Real life is not a clean arc. Real life is ordinary days where you practice, and ordinary days where you don't, and you keep coming back.\n\n"
            "We reach for a smaller, older word: practice. Practice is what a violinist does. Practice is what a doctor does. Practice is what a carpenter does.\n\n"
            "It's what we ask our members to do too. Not to transform. Just to return."
        ),
        'read_minutes': 2,
        'tags': ['tone', 'philosophy'],
        'published': True,
    },
    {
        'title': 'Notes from a first intake call',
        'slug': 'notes-from-a-first-intake-call',
        'kind': 'note',
        'excerpt': 'Three things we heard from early applicants that reshaped our cohort design.',
        'body': (
            "We ran thirty intake calls with people between 22 and 29 before opening the waitlist. Three patterns keep showing up:\n\n"
            "1. They do not want another course. They want a room with people doing the same work.\n"
            "2. They do not trust testimonials. They trust the way someone describes their own problem.\n"
            "3. They want it in English, not because they speak English best, but because the world they're building into does.\n\n"
            "So we are designing small. Thirty to forty people in the first cohort. Twelve weeks. One facilitator they actually know by name."
        ),
        'read_minutes': 2,
        'tags': ['notes', 'cohort-design'],
        'published': True,
    },
    {
        'title': 'What a coach is — and what one isn\u2019t',
        'slug': 'what-a-coach-is',
        'kind': 'essay',
        'excerpt': 'A short working definition for our coach network, and the ethics we ask of every applicant.',
        'body': (
            "A coach is not a therapist. A coach is not a mentor. A coach is a thinking partner who helps you see what you cannot see alone.\n\n"
            "Our coaches are trained in a shared method: listen first, reflect second, ask third, advise rarely. They do not sell urgency. They do not flatten your problem into three steps.\n\n"
            "We ask three things of every coach who applies:\n\n"
            "One — a practice of their own. You cannot hold a room you do not sit in.\n"
            "Two — craft outside coaching. Something they ship, teach, or run. We are not building a profession of pure advice.\n"
            "Three — a refusal to perform. If you read a self-help script on Instagram for a living, this is probably not your school."
        ),
        'read_minutes': 3,
        'tags': ['coaches', 'ethics'],
        'published': True,
    },
]

SAMPLE_COACHES = [
    {
        'name': 'Mai Nguyên',
        'title': 'Lead facilitator',
        'specialties': ['Emotional intelligence', 'Transitions'],
        'languages': ['English', 'Vietnamese'],
        'approach': 'Slow pacing. Careful questions. Writes more than she speaks.',
        'bio': 'Mai has coached young professionals through career and identity transitions for seven years. She teaches the EQ and Inner Work modules of the core cohort.',
        'city': 'Ho Chi Minh City',
        'active': True,
    },
    {
        'name': 'Daniel Pham',
        'title': 'Coach · craft + entrepreneurship',
        'specialties': ['Building craft', 'Early-stage founders'],
        'languages': ['English'],
        'approach': 'Direct, structured. Cares about what you actually ship at the end of each week.',
        'bio': 'Daniel has founded two companies and coached dozens of early operators. He runs the Building Craft pillar and sits weekly open hours for members.',
        'city': 'Hanoi',
        'active': True,
    },
    {
        'name': 'Siti Rahman',
        'title': 'Coach · coaching practice',
        'specialties': ['Coaching practice', 'Peer circles'],
        'languages': ['English', 'Bahasa Melayu'],
        'approach': 'Warm, rigorous. Believes most people over-explain and under-listen.',
        'bio': 'Siti trains our peer-coaching facilitators. She leads the Saturday coaching lab and certifies new coaches before they take members.',
        'city': 'Kuala Lumpur',
        'active': True,
    },
    {
        'name': 'Kai Tanaka',
        'title': 'Coach · inner work',
        'specialties': ['Inner work', 'Identity'],
        'languages': ['English', 'Japanese'],
        'approach': 'Editorial. Uses reading as a tool. Will ask you to write before you speak.',
        'bio': 'Kai has led silent retreats for working adults across Japan and Southeast Asia for a decade. He hosts our monthly deep-work weekends.',
        'city': 'Singapore',
        'active': True,
    },
]


@app.on_event("startup")
async def on_startup():
    # Admin user
    existing_admin = await db.admin_users.find_one({'email': ADMIN_EMAIL})
    if not existing_admin:
        await db.admin_users.insert_one({
            'id': new_id(),
            'email': ADMIN_EMAIL,
            'name': 'Inner Compass Admin',
            'password_hash': hash_password(ADMIN_PASSWORD),
            'role': 'admin',
            'created_at': now_iso(),
        })
        logger.info(f"Seeded admin user: {ADMIN_EMAIL}")

    # Journal posts
    if await db.journal_posts.count_documents({}) == 0:
        for p in SAMPLE_POSTS:
            await db.journal_posts.insert_one({
                'id': new_id(),
                'slug': p['slug'],
                'title': p['title'],
                'kind': p['kind'],
                'excerpt': p['excerpt'],
                'body': p['body'],
                'cover_url': '',
                'author': 'Inner Compass',
                'read_minutes': p.get('read_minutes', 4),
                'published': p.get('published', True),
                'tags': p.get('tags', []),
                'created_at': now_iso(),
                'updated_at': now_iso(),
            })
        logger.info("Seeded journal posts.")

    # Coaches
    if await db.coaches.count_documents({}) == 0:
        for c in SAMPLE_COACHES:
            initials = ''.join([w[0].upper() for w in c['name'].split()[:2]])
            await db.coaches.insert_one({
                'id': new_id(),
                'name': c['name'],
                'title': c['title'],
                'initials': initials,
                'specialties': c['specialties'],
                'languages': c['languages'],
                'approach': c['approach'],
                'bio': c['bio'],
                'city': c['city'],
                'link': '',
                'active': c.get('active', True),
                'created_at': now_iso(),
                'updated_at': now_iso(),
            })
        logger.info("Seeded coaches.")


@app.on_event("shutdown")
async def on_shutdown():
    client.close()


# -------------------- Include + CORS --------------------
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)
