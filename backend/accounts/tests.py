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

class LoginTests(APITestCase):
    def setUp(self):
        User.objects.create_user(
            username='asha',
            password='Blue-Tiger-42!',
        )
    
    def login(self, password='Blue-Tiger-42!'):
        data = {
            'username':'asha',
            'password':password,
        }
        return self.client.post(reverse('login'), data, format='json')
    
    def use_token(self):
        token = self.login().data['token']
        self.client.credentials(HTTP_AUTHORIZATION=f'Token {token}')
        
    def test_login_and_me(self):
        self.use_token()
        res = self.client.get(reverse('me'))
        self.assertEqual(res.data['username'], 'asha')
        
    def test_wrong_password(self):
        res = self.login('wrong')
        self.assertEqual(res.status_code, 400)
        
    def test_jobs_need_login(self):
        res = self.client.get(reverse('job-list'))
        self.assertEqual(res.status_code, 401)
        
    def test_logout_kills_token(self):
        self.use_token()
        res = self.client.post(reverse('logout'))
        self.assertEqual(res.status_code, 204)
        self.assertEqual(self.client.get(reverse('me')).status_code, 401)