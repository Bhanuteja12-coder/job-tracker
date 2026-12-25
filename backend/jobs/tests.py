from django.urls import reverse
from rest_framework.test import APITestCase
from .models import Job
# Create your tests here.
class JobApiTests(APITestCase):
    def setUp(self):
        self.job = Job.objects.create(
            company = 'Acme', role='Developer', notes='referral'
        )
        self.list_url = reverse('job-list')
        self.detail_url = reverse('job-detail', args=[self.job.id])
    
    def test_get_list(self):
        res = self.client.get(self.list_url)
        self.assertEqual(res.status_code, 200)
        self.assertEqual(len(res.data), 1)
    
    
    def test_post(self):
        data = {'company':'globex', 'role':'intern'}
        res = self.client.post(self.list_url, data, format='json')
        self.assertEqual(res.status_code, 201)
        self.assertEqual(Job.objects.count(), 2)

    def test_post_without_company_fails(self):
        res = self.client.post(self.list_url, {'role':'X'}, format='json')
        self.assertEqual(res.status_code, 400)

    def test_put(self):
        data = {'company':'acme', 'role':'senior dev'}
        res = self.client.put(self.detail_url, data, format='json')
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.data['role'], 'senior dev')

    def test_patch(self):
        data = {'status':'interview'}
        res = self.client.patch(self.detail_url, data, format='json')
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.data['status'], 'interview')
        self.assertEqual(res.data['notes'], 'referral')

    def test_delete(self):
        res = self.client.delete(self.detail_url)
        self.assertEqual(res.status_code, 204)
        self.assertEqual(Job.objects.count(), 0)
