from django.urls import reverse
from rest_framework.test import APITestCase
from django.contrib.auth.models import User

# Create your tests here.
class RegisterTests(APITestCase):
    def setUp(self):
        self.url = reverse('register')
        self.data = {
            'username' : 'asha',
            'email' : 'asha@example.com',
            'password' : 'Blue-Tiger-42!',
            'confirm_password' : 'Blue-Tiger-42!',
        }
    
    def post(self, **changes):
        return self.client.post(self.url, {**self.data, **changes}, format='json')
    
    def test_register(self):
        res = self.post()
        self.assertEqual(res.status_code, 201)
        self.assertNotIn('password', res.data)
        user = User.objects.get(username='asha')
        self.assertNotEqual(user.password, self.data['password'])
        self.assertTrue(user.check_password(self.data['password']))
        
    def test_duplicate_username_and_email(self):
        self.post()
        res = self.post(username='ASHA', email='ASHA@example.com')
        self.assertEqual(res.status_code, 400)
        self.assertIn('username', res.data)
        self.assertIn('email', res.data)
        
    def test_weak_password(self):
        res = self.post(password='123', confirm_password='123')
        self.assertEqual(res.status_code, 400)
        self.assertIn('password', res.data)
        
    def test_password_mismatch(self):
        res = self.post(confirm_password='different')
        self.assertEqual(res.status_code, 400)
        self.assertIn('confirm_password', res.data)