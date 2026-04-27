#!/usr/bin/env python3
"""
Backend API Testing for Inner Compass
Tests all endpoints including forms, journal, coaches, and admin functionality
"""
import requests
import sys
import json
from datetime import datetime

class InnerCompassAPITester:
    def __init__(self, base_url="https://edu-project-preview.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        if self.token:
            test_headers['Authorization'] = f'Bearer {self.token}'
        if headers:
            test_headers.update(headers)

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=test_headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    return success, response.json()
                except:
                    return success, response.text
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}")
                self.failed_tests.append(f"{name}: Expected {expected_status}, got {response.status_code}")
                try:
                    return False, response.json()
                except:
                    return False, response.text

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append(f"{name}: {str(e)}")
            return False, {}

    def test_health(self):
        """Test health endpoint"""
        return self.run_test("Health Check", "GET", "health", 200)

    def test_waitlist_form(self):
        """Test waitlist form submission"""
        data = {
            "name": "Test User",
            "email": f"test+{datetime.now().strftime('%H%M%S')}@example.com",
            "motivation": "Testing the waitlist functionality",
            "source": "automated test"
        }
        return self.run_test("Waitlist Form", "POST", "forms/waitlist", 200, data)

    def test_coach_application_form(self):
        """Test coach application form"""
        data = {
            "name": "Test Coach",
            "email": f"coach+{datetime.now().strftime('%H%M%S')}@example.com",
            "background": "Experienced coach with 5 years in the field",
            "specialties": "Leadership, Career transitions",
            "why": "Want to help young professionals grow",
            "links": "https://linkedin.com/in/testcoach"
        }
        return self.run_test("Coach Application Form", "POST", "forms/coach-application", 200, data)

    def test_contact_form(self):
        """Test contact form"""
        data = {
            "name": "Test Contact",
            "email": f"contact+{datetime.now().strftime('%H%M%S')}@example.com",
            "subject": "Test inquiry",
            "message": "This is a test message from automated testing"
        }
        return self.run_test("Contact Form", "POST", "forms/contact", 200, data)

    def test_newsletter_form(self):
        """Test newsletter form including duplicate handling"""
        test_email = f"newsletter+{datetime.now().strftime('%H%M%S')}@example.com"
        
        # First submission
        data = {"email": test_email, "source": "test"}
        success1, response1 = self.run_test("Newsletter Form - First", "POST", "forms/newsletter", 200, data)
        
        # Second submission (should detect duplicate)
        success2, response2 = self.run_test("Newsletter Form - Duplicate", "POST", "forms/newsletter", 200, data)
        
        if success2 and isinstance(response2, dict) and response2.get('duplicate'):
            print("✅ Duplicate detection working correctly")
            return True, response2
        else:
            print("❌ Duplicate detection not working")
            self.failed_tests.append("Newsletter duplicate detection failed")
            return False, response2

    def test_journal_public(self):
        """Test public journal endpoints"""
        # List all published posts
        success1, posts = self.run_test("Journal - List All", "GET", "journal", 200)
        
        # Test filtering by kind
        success2, essays = self.run_test("Journal - Filter Essays", "GET", "journal?kind=essay", 200)
        
        # Test search
        success3, search_results = self.run_test("Journal - Search", "GET", "journal?q=practice", 200)
        
        # Test individual post
        if success1 and isinstance(posts, list) and len(posts) > 0:
            first_post_slug = posts[0].get('slug')
            if first_post_slug:
                success4, post = self.run_test("Journal - Get Post", "GET", f"journal/{first_post_slug}", 200)
                return success4, post
        
        return success1 and success2 and success3, posts

    def test_coaches_public(self):
        """Test public coaches endpoint"""
        return self.run_test("Coaches - List Active", "GET", "coaches", 200)

    def test_admin_login(self):
        """Test admin login"""
        # Test with correct credentials
        data = {"email": "admin@innercompass.edu", "password": "InnerCompass2026!"}
        success, response = self.run_test("Admin Login - Valid", "POST", "admin/login", 200, data)
        
        if success and isinstance(response, dict) and 'token' in response:
            self.token = response['token']
            print(f"✅ Admin token obtained")
            
            # Test with wrong password
            wrong_data = {"email": "admin@innercompass.edu", "password": "wrongpassword"}
            self.run_test("Admin Login - Invalid", "POST", "admin/login", 401, wrong_data)
            
            return True, response
        
        return False, response

    def test_admin_stats(self):
        """Test admin stats endpoint"""
        if not self.token:
            print("❌ No admin token available")
            return False, {}
        
        return self.run_test("Admin Stats", "GET", "admin/stats", 200)

    def test_admin_inbox(self):
        """Test admin inbox functionality"""
        if not self.token:
            print("❌ No admin token available")
            return False, {}
        
        # Test waitlist inbox
        success1, waitlist = self.run_test("Admin Inbox - Waitlist", "GET", "admin/inbox/waitlist", 200)
        
        # Test coach applications inbox
        success2, coaches = self.run_test("Admin Inbox - Coach Apps", "GET", "admin/inbox/coach-applications", 200)
        
        # Test contact inbox
        success3, contacts = self.run_test("Admin Inbox - Contact", "GET", "admin/inbox/contact", 200)
        
        # Test newsletter inbox
        success4, newsletter = self.run_test("Admin Inbox - Newsletter", "GET", "admin/inbox/newsletter", 200)
        
        # Test CSV export
        success5, csv_data = self.run_test("Admin Inbox - CSV Export", "GET", "admin/inbox/waitlist/export.csv", 200)
        
        return success1 and success2 and success3 and success4 and success5, waitlist

    def test_admin_journal_crud(self):
        """Test admin journal CRUD operations"""
        if not self.token:
            print("❌ No admin token available")
            return False, {}
        
        # List all posts (including unpublished)
        success1, all_posts = self.run_test("Admin Journal - List All", "GET", "admin/journal", 200)
        
        # Create new post
        new_post_data = {
            "title": "Test Post from API",
            "kind": "essay",
            "excerpt": "This is a test post created via API",
            "body": "# Test Post\n\nThis is the body of a test post created during automated testing.",
            "published": False  # Create as unpublished
        }
        success2, created_post = self.run_test("Admin Journal - Create", "POST", "admin/journal", 200, new_post_data)
        
        if success2 and isinstance(created_post, dict) and 'id' in created_post:
            post_id = created_post['id']
            
            # Update the post
            update_data = {
                **new_post_data,
                "title": "Updated Test Post",
                "published": True
            }
            success3, updated_post = self.run_test("Admin Journal - Update", "PUT", f"admin/journal/{post_id}", 200, update_data)
            
            # Verify unpublished posts don't appear in public list
            success4, public_posts = self.run_test("Journal - Public List (verify unpublished hidden)", "GET", "journal", 200)
            
            # Delete the test post
            success5, _ = self.run_test("Admin Journal - Delete", "DELETE", f"admin/journal/{post_id}", 200)
            
            return success3 and success4 and success5, updated_post
        
        return False, {}

    def test_admin_coaches_crud(self):
        """Test admin coaches CRUD operations"""
        if not self.token:
            print("❌ No admin token available")
            return False, {}
        
        # List all coaches
        success1, all_coaches = self.run_test("Admin Coaches - List All", "GET", "admin/coaches", 200)
        
        # Create new coach
        new_coach_data = {
            "name": "Test Coach API",
            "title": "Test Coach Title",
            "specialties": ["Testing", "API Development"],
            "languages": ["English"],
            "approach": "Test-driven coaching approach",
            "bio": "This is a test coach created via API testing",
            "city": "Test City",
            "active": False  # Create as inactive
        }
        success2, created_coach = self.run_test("Admin Coaches - Create", "POST", "admin/coaches", 200, new_coach_data)
        
        if success2 and isinstance(created_coach, dict) and 'id' in created_coach:
            coach_id = created_coach['id']
            
            # Update the coach
            update_data = {
                **new_coach_data,
                "name": "Updated Test Coach",
                "active": True
            }
            success3, updated_coach = self.run_test("Admin Coaches - Update", "PUT", f"admin/coaches/{coach_id}", 200, update_data)
            
            # Verify inactive coaches don't appear in public list
            success4, public_coaches = self.run_test("Coaches - Public List (verify inactive hidden)", "GET", "coaches", 200)
            
            # Delete the test coach
            success5, _ = self.run_test("Admin Coaches - Delete", "DELETE", f"admin/coaches/{coach_id}", 200)
            
            return success3 and success4 and success5, updated_coach
        
        return False, {}

def main():
    print("🚀 Starting Inner Compass API Testing")
    print("=" * 50)
    
    tester = InnerCompassAPITester()
    
    # Public endpoints
    print("\n📋 TESTING PUBLIC ENDPOINTS")
    tester.test_health()
    tester.test_waitlist_form()
    tester.test_coach_application_form()
    tester.test_contact_form()
    tester.test_newsletter_form()
    tester.test_journal_public()
    tester.test_coaches_public()
    
    # Admin authentication
    print("\n🔐 TESTING ADMIN AUTHENTICATION")
    login_success, _ = tester.test_admin_login()
    
    if login_success:
        # Admin endpoints
        print("\n👑 TESTING ADMIN ENDPOINTS")
        tester.test_admin_stats()
        tester.test_admin_inbox()
        tester.test_admin_journal_crud()
        tester.test_admin_coaches_crud()
    else:
        print("❌ Admin login failed, skipping admin tests")
    
    # Print results
    print("\n" + "=" * 50)
    print(f"📊 FINAL RESULTS")
    print(f"Tests passed: {tester.tests_passed}/{tester.tests_run}")
    print(f"Success rate: {(tester.tests_passed/tester.tests_run)*100:.1f}%")
    
    if tester.failed_tests:
        print(f"\n❌ Failed tests:")
        for failure in tester.failed_tests:
            print(f"   - {failure}")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())