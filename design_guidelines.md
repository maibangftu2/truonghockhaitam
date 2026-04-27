{
  "brand": {
    "name_primary": "Trường Học Khai Tâm",
    "name_secondary": "Inner Compass",
    "tagline": "Find your inner compass. Build your outer life.",
    "tone": {
      "attributes": ["quiet", "reflective", "editorial", "craft-forward", "community-first", "honest"],
      "copy_rules": {
        "do": [
          "Use short verbs and concrete nouns.",
          "Write like a thoughtful journal: precise, calm, non-salesy.",
          "Prefer specifics over hype (e.g., 'Cohort 1 launching Summer 2026').",
          "Use 'we' sparingly; center the reader and the work.",
          "Use sentence case for most UI labels; Title Case only for page titles if needed."
        ],
        "dont": [
          "No self-help clichés (e.g., 'unleash', 'best self', 'transform your life').",
          "No guru/personal-brand vibe.",
          "No fake numbers, no vanity metrics.",
          "No pricing on homepage (pricing lives on /membership only)."
        ]
      }
    }
  },

  "design_tokens": {
    "colors": {
      "fixed_palette_hex": {
        "brand_teal": "#0F6E56",
        "surface_dark_teal_800": "#085041",
        "bg_accent_teal_50": "#E1F5EE",
        "text_neutral_gray": "#5F5E5A",
        "accent_coral": "#D85A30",
        "bg_base_offwhite": "#FAFAF7",
        "bg_base_white": "#FFFFFF"
      },
      "semantic": {
        "bg": "#FAFAF7",
        "bg_elevated": "#FFFFFF",
        "bg_subtle": "#E1F5EE",
        "text": "#1F2321",
        "text_muted": "#5F5E5A",
        "text_on_dark": "#FAFAF7",
        "border": "rgba(8, 80, 65, 0.14)",
        "border_strong": "rgba(8, 80, 65, 0.22)",
        "primary": "#0F6E56",
        "primary_hover": "#085041",
        "primary_active": "#064437",
        "primary_foreground": "#FAFAF7",
        "accent": "#D85A30",
        "accent_hover": "#C24F2A",
        "accent_foreground": "#FAFAF7",
        "focus_ring": "rgba(15, 110, 86, 0.35)",
        "link": "#0F6E56",
        "link_hover": "#085041",
        "danger": "#B42318",
        "warning": "#B54708",
        "success": "#0F6E56",
        "info": "#0F6E56"
      },
      "gradients": {
        "allowed_usage": "Decorative overlays only; never exceed 20% viewport; never on reading areas; never on small UI elements (<100px).",
        "hero_overlay": "radial-gradient(900px 420px at 18% 18%, rgba(225,245,238,0.95) 0%, rgba(250,250,247,0.0) 60%), radial-gradient(700px 360px at 82% 22%, rgba(225,245,238,0.75) 0%, rgba(250,250,247,0.0) 62%)",
        "footer_whisper": "linear-gradient(180deg, rgba(225,245,238,0.0) 0%, rgba(225,245,238,0.55) 100%)"
      }
    },

    "typography": {
      "font_families": {
        "ui_sans": "Inter, ui-sans-serif, system-ui",
        "editorial_serif": "Fraunces, ui-serif, Georgia",
        "mono": "ui-monospace, SFMono-Regular, Menlo, Monaco"
      },
      "scale_tailwind": {
        "h1": "text-4xl sm:text-5xl lg:text-6xl",
        "h2": "text-base md:text-lg",
        "h3": "text-lg md:text-xl",
        "body": "text-sm md:text-base",
        "small": "text-xs md:text-sm"
      },
      "leading_tracking": {
        "h1": "leading-[1.05] tracking-[-0.02em]",
        "h2": "leading-[1.35] tracking-[-0.01em]",
        "body": "leading-[1.65]",
        "serif_body": "leading-[1.75]"
      }
    },

    "spacing": {
      "scale_px": {
        "0": 0,
        "1": 4,
        "2": 8,
        "3": 12,
        "4": 16,
        "5": 20,
        "6": 24,
        "8": 32,
        "10": 40,
        "12": 48,
        "16": 64,
        "20": 80,
        "24": 96,
        "32": 128
      },
      "layout": {
        "container": "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8",
        "section_padding": "py-14 sm:py-18 lg:py-22",
        "section_gap": "gap-8 sm:gap-10 lg:gap-12"
      }
    },

    "radius": {
      "scale": {
        "xs": "6px",
        "sm": "10px",
        "md": "14px",
        "lg": "18px",
        "xl": "24px"
      },
      "usage": {
        "buttons": "10px",
        "cards": "14px",
        "inputs": "10px"
      }
    },

    "shadows": {
      "scale": {
        "xs": "0 1px 0 rgba(8,80,65,0.06)",
        "sm": "0 1px 2px rgba(8,80,65,0.08), 0 1px 0 rgba(8,80,65,0.06)",
        "md": "0 10px 24px rgba(8,80,65,0.10)",
        "focus": "0 0 0 4px rgba(15,110,86,0.22)"
      },
      "principle": "Shadows are quiet and editorial—used to separate layers, not to decorate."
    },

    "borders": {
      "width": {
        "hairline": "1px",
        "icon_stroke": "1.5px"
      }
    },

    "css_custom_properties": {
      "notes": "Main agent should map these into /frontend/src/index.css :root and shadcn tokens (HSL) while preserving the fixed hex palette above.",
      "vars": {
        "--ic-bg": "#FAFAF7",
        "--ic-surface": "#FFFFFF",
        "--ic-subtle": "#E1F5EE",
        "--ic-text": "#1F2321",
        "--ic-muted": "#5F5E5A",
        "--ic-border": "rgba(8, 80, 65, 0.14)",
        "--ic-primary": "#0F6E56",
        "--ic-primary-ink": "#FAFAF7",
        "--ic-accent": "#D85A30",
        "--ic-accent-ink": "#FAFAF7",
        "--ic-dark": "#085041",
        "--ic-ring": "rgba(15, 110, 86, 0.35)",
        "--ic-radius": "14px",
        "--ic-radius-btn": "10px",
        "--ic-shadow-sm": "0 1px 2px rgba(8,80,65,0.08), 0 1px 0 rgba(8,80,65,0.06)",
        "--ic-shadow-md": "0 10px 24px rgba(8,80,65,0.10)"
      }
    }
  },

  "component_path": {
    "shadcn_ui": {
      "button": "/app/frontend/src/components/ui/button.jsx",
      "card": "/app/frontend/src/components/ui/card.jsx",
      "accordion": "/app/frontend/src/components/ui/accordion.jsx",
      "input": "/app/frontend/src/components/ui/input.jsx",
      "textarea": "/app/frontend/src/components/ui/textarea.jsx",
      "label": "/app/frontend/src/components/ui/label.jsx",
      "select": "/app/frontend/src/components/ui/select.jsx",
      "tabs": "/app/frontend/src/components/ui/tabs.jsx",
      "dialog": "/app/frontend/src/components/ui/dialog.jsx",
      "sheet": "/app/frontend/src/components/ui/sheet.jsx",
      "table": "/app/frontend/src/components/ui/table.jsx",
      "pagination": "/app/frontend/src/components/ui/pagination.jsx",
      "navigation_menu": "/app/frontend/src/components/ui/navigation-menu.jsx",
      "separator": "/app/frontend/src/components/ui/separator.jsx",
      "sonner_toast": "/app/frontend/src/components/ui/sonner.jsx",
      "calendar": "/app/frontend/src/components/ui/calendar.jsx",
      "dropdown_menu": "/app/frontend/src/components/ui/dropdown-menu.jsx",
      "tooltip": "/app/frontend/src/components/ui/tooltip.jsx",
      "scroll_area": "/app/frontend/src/components/ui/scroll-area.jsx",
      "skeleton": "/app/frontend/src/components/ui/skeleton.jsx"
    },
    "recommended_new_components_js": {
      "StickyNav": "Create /app/frontend/src/components/StickyNav.js",
      "Hero": "Create /app/frontend/src/components/Hero.js",
      "PillarCard": "Create /app/frontend/src/components/PillarCard.js",
      "DualPathCard": "Create /app/frontend/src/components/DualPathCard.js",
      "QuoteBlock": "Create /app/frontend/src/components/QuoteBlock.js",
      "JournalCard": "Create /app/frontend/src/components/JournalCard.js",
      "FAQAccordion": "Compose from shadcn Accordion in /app/frontend/src/components/FAQAccordion.js",
      "Footer": "Create /app/frontend/src/components/Footer.js",
      "CTAButton": "Wrap shadcn Button variants in /app/frontend/src/components/CTAButton.js",
      "FormField": "Compose Label+Input+errors in /app/frontend/src/components/FormField.js",
      "AdminShell": "Create /app/frontend/src/components/admin/AdminShell.js"
    }
  },

  "component_patterns": {
    "global_rules": {
      "data_testid": "Every interactive and key informational element MUST include data-testid in kebab-case describing role (e.g., data-testid=\"sticky-nav-join-community-button\").",
      "iconography": "Line icons only, 1.5px stroke, rounded caps/joins, no fills, no gradients, no 3D.",
      "surfaces": "Reading surfaces are solid (off-white or white). Use teal-50 only as subtle section tint."
    },

    "StickyNav": {
      "behavior": {
        "position": "sticky top-0 z-50",
        "initial": "transparent background over hero",
        "on_scroll": "background becomes white with subtle border + shadow",
        "mobile": "hamburger opens Sheet with primary links + CTAs"
      },
      "layout": {
        "desktop": "Left: wordmark; Center: primary links; Right: dual CTA",
        "wordmark": "Trường Học Khai Tâm (Inter, 600) + Inner Compass (small caps/italic)"
      },
      "tailwind": {
        "wrapper": "sticky top-0 z-50 transition-colors duration-200",
        "state_scrolled": "bg-white/92 backdrop-blur supports-[backdrop-filter]:bg-white/75 border-b border-[var(--ic-border)] shadow-[var(--ic-shadow-sm)]",
        "state_top": "bg-transparent"
      },
      "links": {
        "style": "text-sm text-[var(--ic-muted)] hover:text-[var(--ic-text)]",
        "active": "text-[var(--ic-text)] underline underline-offset-8 decoration-[rgba(15,110,86,0.35)]"
      }
    },

    "CTAButton": {
      "variants": {
        "primary": {
          "use": "Join the community",
          "style": "bg-[var(--ic-primary)] text-[var(--ic-primary-ink)] hover:bg-[var(--ic-dark)]",
          "radius": "rounded-[var(--ic-radius-btn)]"
        },
        "secondary": {
          "use": "I'm a coach",
          "style": "bg-white text-[var(--ic-dark)] border border-[var(--ic-border-strong)] hover:border-[rgba(8,80,65,0.35)]",
          "radius": "rounded-[var(--ic-radius-btn)]"
        },
        "ghost": {
          "use": "Read the method / Browse journal",
          "style": "bg-transparent text-[var(--ic-primary)] hover:bg-[rgba(225,245,238,0.6)]"
        }
      },
      "micro_interactions": {
        "hover": "translate-y-[-1px] shadow-[var(--ic-shadow-sm)]",
        "press": "translate-y-[0px] scale-[0.99]",
        "focus": "outline-none ring-4 ring-[var(--ic-ring)]"
      },
      "restriction": "Do not use transition: all. Use transition-colors + transition-shadow + transition-transform separately."
    },

    "Hero": {
      "height": "60vh (min-h-[520px] on desktop, min-h-[460px] on mobile)",
      "composition": {
        "left": "H1 + short subheading + dual CTA + 'Cohort 1 launching Summer 2026'",
        "right": "Compass SVG (line art) with slow rotate"
      },
      "background": {
        "base": "bg-[var(--ic-bg)]",
        "overlay": "Use gradients.hero_overlay as a decorative overlay only (max 20% viewport).",
        "texture": "Optional subtle noise via CSS background-image (very low opacity)."
      },
      "copy": {
        "headline_examples": [
          "A school for inner work—and outer craft.",
          "Practice emotional clarity. Build what matters."
        ],
        "subheading_examples": [
          "A community-first membership and coach marketplace for young adults in Vietnam and Southeast Asia.",
          "Quiet structure for people who read, reflect, and ship."
        ],
        "meta_line": "Cohort 1 launching Summer 2026"
      }
    },

    "PillarCard": {
      "grid": "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6",
      "card_style": "bg-white border border-[var(--ic-border)] rounded-[var(--ic-radius)] shadow-[var(--ic-shadow-xs)] hover:shadow-[var(--ic-shadow-sm)]",
      "content": "Icon (1.5px stroke) + title + 2-line description + 2 bullet outcomes",
      "pillars": [
        {"title": "Emotional Intelligence", "slug": "eq"},
        {"title": "Inner Work", "slug": "inner-work"},
        {"title": "Coaching Practice", "slug": "coaching"},
        {"title": "Building Craft", "slug": "craft"}
      ],
      "icon_direction": "Simple compass-adjacent geometry: arcs, ticks, north marker; avoid hearts/brains/lightbulbs."
    },

    "DualPathCard": {
      "layout": "Two cards side-by-side on desktop; stacked on mobile",
      "member_card": {
        "title": "Member",
        "bullets": ["Weekly prompts", "Peer circles", "Journal access", "Coach marketplace"],
        "cta": "Join the community"
      },
      "coach_card": {
        "title": "Coach",
        "bullets": ["Profile + discovery", "Applications inbox", "Ethics + craft standards", "Community referrals"],
        "cta": "Apply as coach"
      },
      "visual": "Use a thin vertical divider line on desktop (Separator) and subtle teal-50 tint behind the section."
    },

    "QuoteBlock": {
      "purpose": "Composite anonymous quote block (editorial, not testimonial badges).",
      "style": "Serif body (Fraunces/Source Serif), larger leading, left border accent in teal.",
      "tailwind": "bg-white border border-[var(--ic-border)] rounded-[var(--ic-radius)] p-6 sm:p-8",
      "quote_examples": [
        "I didn’t need motivation. I needed a practice I could return to on ordinary days.",
        "The work is quiet. The results are not."
      ],
      "attribution": "Use '— Member, Ho Chi Minh City' style; no headshots, no star ratings."
    },

    "JournalCard": {
      "types": ["Essay", "Podcast", "Note"],
      "card": "Card with eyebrow (type), title, 2-line excerpt, meta (date, read time)",
      "filters": "Tabs for type + Select for topic; keep controls compact",
      "empty_state": "Short, calm: 'Nothing here yet. Try a different filter.'"
    },

    "FAQAccordion": {
      "component": "Use shadcn Accordion (collapsed by default).",
      "style": "Hairline borders, generous spacing, no heavy chevrons.",
      "copy_examples": [
        {"q": "Is this therapy?", "a": "No. This is education and practice. If you need clinical support, we’ll point you to resources."},
        {"q": "Do I need coaching experience?", "a": "No. Members come to learn, reflect, and build. Coaches apply separately."}
      ]
    },

    "Footer": {
      "layout": "4-column on desktop (About, Pages, Forms, Social). 2-column on mobile.",
      "style": "Off-white base with footer_whisper gradient only as background tint.",
      "content": "Newsletter form + minimal links + small legal line."
    },

    "FormField": {
      "pattern": "Label + helper text + Input/Textarea + inline error",
      "states": {
        "default": "border-[var(--ic-border)]",
        "focus": "ring-4 ring-[var(--ic-ring)] border-[rgba(15,110,86,0.35)]",
        "error": "border-[rgba(180,35,24,0.45)] ring-4 ring-[rgba(180,35,24,0.12)]"
      },
      "copy_examples": {
        "waitlist": {"label": "Email", "helper": "One email per person. No spam."},
        "coach_apply": {"label": "Coaching background", "helper": "A few lines. Links welcome."}
      }
    },

    "AdminShell": {
      "principle": "Admin is calm and utilitarian; same brand tokens, less ornament.",
      "layout": "Left sidebar (desktop) / Sheet (mobile) + top bar + content area",
      "components": "Table for inbox lists, Tabs for inbox categories, Dialog for confirm actions",
      "empty_states": "Use Skeleton while loading; empty copy: 'No submissions yet.'"
    }
  },

  "page_blueprints": {
    "global": {
      "grid": {
        "desktop": "12-col grid inside max-w-6xl container",
        "mobile": "Single column; avoid dense multi-column text"
      },
      "section_heading_pattern": "Eyebrow (text-xs uppercase tracking-wide in muted) + H2 (text-base md:text-lg) + 1-2 sentence body"
    },

    "/": {
      "sections": [
        {
          "id": "hero",
          "height": "60vh",
          "desktop": "Left 7 cols copy, right 5 cols compass SVG",
          "mobile": "Compass below copy; CTAs stacked",
          "copy_examples": [
            "Find your inner compass. Build your outer life.",
            "Cohort 1 launching Summer 2026"
          ]
        },
        {
          "id": "pillars",
          "desktop": "4-up PillarCard grid",
          "mobile": "2-up then 1-up",
          "copy_examples": [
            "Four pillars. One practice.",
            "A curriculum you can live with."
          ]
        },
        {
          "id": "two-ways-in",
          "desktop": "DualPathCard side-by-side",
          "mobile": "Stacked cards",
          "copy_examples": [
            "Two ways in.",
            "Join as a member—or apply as a coach."
          ]
        },
        {
          "id": "method-preview",
          "desktop": "Split: left short bullets, right small diagram/steps",
          "mobile": "Bullets then steps",
          "copy_examples": [
            "A method you can repeat.",
            "Notice → Name → Choose → Practice"
          ]
        },
        {
          "id": "quote-block",
          "desktop": "Full-width QuoteBlock",
          "mobile": "Full-width",
          "copy_examples": [
            "The work is quiet. The results are not.",
            "— Member, Hanoi"
          ]
        },
        {
          "id": "journal-preview",
          "desktop": "3 JournalCards + link to /journal",
          "mobile": "Carousel or stacked cards",
          "copy_examples": [
            "Journal",
            "Essays, notes, and audio—built for rereading."
          ]
        },
        {
          "id": "coach-preview",
          "desktop": "Row of coach cards (no photos; initials avatar + line icon)",
          "mobile": "Horizontal scroll area",
          "copy_examples": [
            "Coaches",
            "Find a coach who works with care."
          ]
        },
        {
          "id": "about-preview",
          "desktop": "Short founder note + link to /about",
          "mobile": "Single column",
          "copy_examples": [
            "About",
            "Built by a coach and entrepreneur who prefers craft over noise."
          ]
        },
        {
          "id": "faq",
          "desktop": "Accordion in 2 columns (split questions) or single column",
          "mobile": "Single column",
          "copy_examples": [
            "FAQ",
            "Clear answers. No hype."
          ]
        },
        {
          "id": "final-cta",
          "desktop": "Centered but left-aligned text block + waitlist form",
          "mobile": "Stacked",
          "copy_examples": [
            "Join the waitlist.",
            "Get the first cohort note when it’s ready."
          ]
        }
      ]
    },

    "/method": {
      "layout": {
        "hero": "Short hero (40vh) with method statement + small compass mark",
        "body": "Editorial longform with serif sections + callout cards",
        "sidebar": "On desktop, sticky mini-TOC (ScrollArea)"
      },
      "copy_examples": [
        "The method is simple on purpose.",
        "Practice beats intensity."
      ]
    },

    "/membership": {
      "layout": {
        "hero": "Clear membership promise + 'Cohort 1 launching Summer 2026'",
        "tiers": "1–2 tiers in Cards; comparison bullets; no gimmicky toggles",
        "faq": "Accordion",
        "cta": "Join waitlist form"
      },
      "copy_examples": [
        "Membership",
        "A steady place to practice."
      ]
    },

    "/coaches": {
      "layout": {
        "top": "Filters row (topic, language, availability) + search input",
        "grid": "Coach cards grid (2–3 columns desktop, 1 column mobile)",
        "card": "No photos. Use initials Avatar + specialties + short approach line + 'View profile'"
      },
      "copy_examples": [
        "Coaches",
        "Browse by practice, not by hype."
      ]
    },

    "/about": {
      "layout": {
        "hero": "Founder note + mission; small portrait optional ONLY if non-stock and quiet (otherwise omit)",
        "sections": "Why this school, what we believe, how we work",
        "cta": "Contact / Newsletter"
      },
      "copy_examples": [
        "A school, not a stage.",
        "Built for people who want to practice—and build."
      ]
    },

    "/journal": {
      "layout": {
        "top": "Tabs (Essay/Podcast/Note) + topic Select + search",
        "list": "JournalCard list with Pagination",
        "sidebar": "Optional: 'Start here' list"
      },
      "copy_examples": [
        "Journal",
        "Notes for rereading."
      ]
    },

    "/journal/:slug": {
      "layout": {
        "header": "Title + meta + share (ghost button) + back link",
        "body": "Serif longform; pull quotes; footnotes style",
        "end": "Next/Prev + newsletter subscribe"
      },
      "copy_examples": [
        "Back to Journal",
        "If you want the next essay, subscribe."
      ]
    },

    "/admin/login": {
      "layout": {
        "centered_card": "Card with email/password + subtle brand mark",
        "security": "No social login; keep minimal"
      },
      "copy_examples": [
        "Admin login",
        "Use your school account."
      ]
    },

    "/admin": {
      "layout": {
        "dashboard": "Stats cards (counts only if real), recent submissions table, quick links",
        "note": "Avoid fake metrics; show 'New submissions' counts only."
      },
      "copy_examples": [
        "Dashboard",
        "Inbox first."
      ]
    },

    "/admin/inbox/*": {
      "layout": {
        "tabs": "Waitlist / Coach apps / Contact / Newsletter",
        "table": "Table with row click to open Dialog/Drawer detail",
        "actions": "Mark as reviewed, export CSV"
      },
      "copy_examples": [
        "Inbox",
        "Review, reply, archive."
      ]
    },

    "/admin/journal": {
      "layout": {
        "list": "Table list + 'New entry' button",
        "editor": "Two-pane: fields left, preview right (desktop); stacked on mobile"
      },
      "copy_examples": [
        "Journal CMS",
        "Drafts are allowed."
      ]
    },

    "/admin/coaches": {
      "layout": {
        "list": "Table list + filters",
        "editor": "Card form with sections: profile, specialties, availability, links"
      },
      "copy_examples": [
        "Coach management",
        "Keep profiles short and specific."
      ]
    }
  },

  "motion_interaction_spec": {
    "principles": [
      "Subtle, editorial motion. Nothing bouncy.",
      "Prefer opacity + small translateY (6–10px) for entrances.",
      "Compass rotates slowly (8–14s per revolution), pauses on reduced motion.",
      "No parallax gimmicks."
    ],
    "durations": {
      "fast": "120ms",
      "base": "180ms",
      "slow": "260ms"
    },
    "easing": {
      "standard": "cubic-bezier(0.2, 0.8, 0.2, 1)",
      "entrance": "cubic-bezier(0.16, 1, 0.3, 1)"
    },
    "on_scroll": {
      "sections": "Fade-up once when entering viewport (IntersectionObserver).",
      "reduced_motion": "If prefers-reduced-motion, disable transforms and keep opacity static."
    },
    "hover": {
      "cards": "shadow increases slightly + border darkens a touch",
      "links": "underline appears with underline-offset-6"
    }
  },

  "illustration_direction": {
    "compass_svg": {
      "style": "Minimal line art, 1.5px stroke, rounded caps, no fill.",
      "motifs": ["outer ring", "tick marks", "north marker", "subtle inner arc"],
      "colors": ["#085041", "rgba(8,80,65,0.55)", "#0F6E56"],
      "animation": "Slow rotate on hero only; do not animate elsewhere.",
      "placement": "Hero right side; also as small mark in footer and admin login."
    },
    "pillar_icons": {
      "style": "Same stroke weight; geometric; avoid literal emojis.",
      "set": {
        "EQ": "Arc + small dot cluster (signals awareness)",
        "Inner Work": "Concentric rings (signals reflection)",
        "Coaching Practice": "Two intersecting paths + node points (signals dialogue)",
        "Building Craft": "Grid + one highlighted cell (signals iteration)"
      }
    },
    "textures": {
      "rule": "Very subtle noise/grain only; keep opacity under 0.06.",
      "css_snippet": "background-image: radial-gradient(rgba(8,80,65,0.04) 1px, transparent 1px); background-size: 18px 18px;"
    }
  },

  "accessibility": {
    "contrast_notes": [
      "Teal (#0F6E56) on off-white (#FAFAF7) is generally strong; verify AA for small text (use text-sm+ and 500 weight).",
      "Avoid using neutral gray (#5F5E5A) for small text on teal-50 backgrounds unless font size is >= 14px and weight >= 500.",
      "Focus rings must be visible on both white and teal-50 surfaces (use ring-4 with --ic-ring).",
      "All icons must have sufficient contrast; prefer dark teal (#085041) for strokes."
    ],
    "keyboard": [
      "Sticky nav: ensure tab order is logical; skip-to-content link at top.",
      "Accordion: use shadcn for ARIA compliance.",
      "Admin tables: row actions must be reachable and have visible focus."
    ],
    "reduced_motion": "Respect prefers-reduced-motion: disable compass rotation and scroll entrances."
  },

  "image_urls": {
    "background_textures": [
      {
        "category": "subtle-abstract",
        "description": "Use as a faint decorative background in hero only (mask/opacity <= 0.08).",
        "url": "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MTN8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGxpbmUlMjBhcnQlMjB0ZWFsJTIwb2ZmJTIwd2hpdGUlMjB0ZXh0dXJlfGVufDB8fHx0ZWFsfDE3NzcyODQyNjB8MA&ixlib=rb-4.1.0&q=85"
      },
      {
        "category": "subtle-abstract",
        "description": "Optional section divider background (very low opacity).",
        "url": "https://images.unsplash.com/photo-1554316224-0ed275ff54ea?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MTN8MHwxfHNlYXJjaHwzfHxhYnN0cmFjdCUyMGxpbmUlMjBhcnQlMjB0ZWFsJTIwb2ZmJTIwd2hpdGUlMjB0ZXh0dXJlfGVufDB8fHx0ZWFsfDE3NzcyODQyNjB8MA&ixlib=rb-4.1.0&q=85"
      }
    ],
    "photography": [
      {
        "category": "rule",
        "description": "Do NOT use stock smiling young-people photos. Prefer SVG compass + abstract line art + negative space.",
        "url": ""
      }
    ]
  },

  "dos_and_donts": {
    "do": [
      "Keep layouts editorial: left-aligned text, generous margins, calm hierarchy.",
      "Use teal as structure (links, borders, headings accents), coral only for rare emphasis (primary CTA, small highlights).",
      "Use serif only for longform reading and quotes; keep UI in Inter.",
      "Use line icons with consistent 1.5px stroke.",
      "Use real statements: 'Cohort 1 launching Summer 2026'.",
      "Keep animations subtle and purposeful."
    ],
    "dont": [
      "No bright gradient-heavy edtech look.",
      "No parallax gimmicks.",
      "No testimonial carousels with faces/badges.",
      "No pricing on homepage.",
      "No centered-everything layouts.",
      "No emoji icons."
    ]
  },

  "instructions_to_main_agent": {
    "css": [
      "Replace CRA default App.css styles; do not center the app container.",
      "Update /frontend/src/index.css shadcn tokens to match the semantic palette; keep fixed hex palette as source of truth.",
      "Add a subtle noise utility class (opacity <= 0.06) and hero overlay gradient class; ensure gradient area <= 20% viewport.",
      "Do not use transition: all anywhere."
    ],
    "fonts": [
      "Load Inter + Fraunces via Google Fonts in index.html (or CSS import).",
      "Use Inter for UI and headings; Fraunces for quotes and journal body only."
    ],
    "components": [
      "Compose pages using shadcn primitives (Button, Card, Accordion, Tabs, Table, Sheet, Dialog).",
      "Implement StickyNav scroll state with IntersectionObserver or scroll listener; add data-testid to nav links and CTAs.",
      "Ensure every form input/button has data-testid; include error message elements with data-testid too."
    ],
    "performance": [
      "Prefer SVG illustrations over images; if using Unsplash textures, lazy-load and keep opacity low.",
      "Avoid heavy animation libraries; use CSS + small IntersectionObserver helper."
    ]
  }
}

<General UI UX Design Guidelines>  
    - You must **not** apply universal transition. Eg: `transition: all`. This results in breaking transforms. Always add transitions for specific interactive elements like button, input excluding transforms
    - You must **not** center align the app container, ie do not add `.App { text-align: center; }` in the css file. This disrupts the human natural reading flow of text
   - NEVER: use AI assistant Emoji characters like`🤖🧠💭💡🔮🎯📚🎭🎬🎪🎉🎊🎁🎀🎂🍰🎈🎨🎰💰💵💳🏦💎🪙💸🤑📊📈📉💹🔢🏆🥇 etc for icons. Always use **FontAwesome cdn** or **lucid-react** library already installed in the package.json

 **GRADIENT RESTRICTION RULE**
NEVER use dark/saturated gradient combos (e.g., purple/pink) on any UI element.  Prohibited gradients: blue-500 to purple 600, purple 500 to pink-500, green-500 to blue-500, red to pink etc
NEVER use dark gradients for logo, testimonial, footer etc
NEVER let gradients cover more than 20% of the viewport.
NEVER apply gradients to text-heavy content or reading areas.
NEVER use gradients on small UI elements (<100px width).
NEVER stack multiple gradient layers in the same viewport.

**ENFORCEMENT RULE:**
    • Id gradient area exceeds 20% of viewport OR affects readability, **THEN** use solid colors

**How and where to use:**
   • Section backgrounds (not content backgrounds)
   • Hero section header content. Eg: dark to light to dark color
   • Decorative overlays and accent elements only
   • Hero section with 2-3 mild color
   • Gradients creation can be done for any angle say horizontal, vertical or diagonal

- For AI chat, voice application, **do not use purple color. Use color like light green, ocean blue, peach orange etc**

</Font Guidelines>

- Every interaction needs micro-animations - hover states, transitions, parallax effects, and entrance animations. Static = dead. 
   
- Use 2-3x more spacing than feels comfortable. Cramped designs look cheap.

- Subtle grain textures, noise overlays, custom cursors, selection states, and loading animations: separates good from extraordinary.
   
- Before generating UI, infer the visual style from the problem statement (palette, contrast, mood, motion) and immediately instantiate it by setting global design tokens (primary, secondary/accent, background, foreground, ring, state colors), rather than relying on any library defaults. Don't make the background dark as a default step, always understand problem first and define colors accordingly
    Eg: - if it implies playful/energetic, choose a colorful scheme
           - if it implies monochrome/minimal, choose a black–white/neutral scheme

**Component Reuse:**
	- Prioritize using pre-existing components from src/components/ui when applicable
	- Create new components that match the style and conventions of existing components when needed
	- Examine existing components to understand the project's component patterns before creating new ones

**IMPORTANT**: Do not use HTML based component like dropdown, calendar, toast etc. You **MUST** always use `/app/frontend/src/components/ui/ ` only as a primary components as these are modern and stylish component

**Best Practices:**
	- Use Shadcn/UI as the primary component library for consistency and accessibility
	- Import path: ./components/[component-name]

**Export Conventions:**
	- Components MUST use named exports (export const ComponentName = ...)
	- Pages MUST use default exports (export default function PageName() {...})

**Toasts:**
  - Use `sonner` for toasts"
  - Sonner component are located in `/app/src/components/ui/sonner.tsx`

Use 2–4 color gradients, subtle textures/noise overlays, or CSS-based noise to avoid flat visuals.
</General UI UX Design Guidelines>
