from django.urls import reverse
from django.contrib.auth.models import User
from rest_framework.test import APITestCase
from .models import Job
# Create your tests here.
class JobApiTests(APITestCase):
    def setUp(self):
        self.client.force_authenticate(User.objects.create_user('tester'))
        self.job = Job.objects.create(
            company = 'Acme', role='Developer', notes='referral'
        )
        self.list_url = reverse('job-list')
        self.detail_url = reverse('job-detail', args=[self.job.id])
    
    def test_get_list(self):
        res = self.client.get(self.list_url)
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.data['count'], 1)
    
    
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

    def test_filter_by_status(self):
        Job.objects.create(company='globex', role='intern', status='offer')
        res = self.client.get(self.list_url, {'status':'offer'})
        self.assertEqual([j['company'] for j in res.data['results']], ['globex'])

    def test_search_ignores_case(self):
        res = self.client.get(self.list_url, {'search':'acm'})
        self.assertEqual(res.data['count'], 1)

    def test_search_and_status_together(self):
        res = self.client.get(
            self.list_url, {'search':'acme', 'status':'offer'}
        )
        self.assertEqual(res.data['count'], 0)

    def test_invalid_status(self):
        res = self.client.get(self.list_url, {'status':'abc'})
        self.assertEqual(res.status_code, 400)

    def test_pagination(self):
        for i in range(6):
            Job.objects.create(company=f'C{i}', role='dev')
        first = self.client.get(self.list_url)
        second = self.client.get(self.list_url, {'page':2})
        self.assertEqual(first.data['count'], 7)
        self.assertEqual(len(first.data['results']), 5)
        self.assertEqual(len(second.data['results']), 2)

    def test_sort_by_company(self):
        Job.objects.create(company='aardvark', role='Dev')
        res = self.client.get(self.list_url, {'ordering': 'company'})
        names = [j['company'] for j in res.data['results']]
        self.assertEqual(names, ['aardvark', 'Acme'])

    def test_invalid_ordering(self):
        res = self.client.get(self.list_url, {'ordering':'abc'})
        self.assertEqual(res.status_code, 400)
    
    def test_stats(self):
        Job.objects.create(company='B', role='Dev', status='offer')
        Job.objects.create(company='C', role='Dev', status='offer')
        res = self.client.get(reverse('job-stats'))
        self.assertEqual(res.data['total'], 3)
        self.assertEqual(res.data['by_status']['offer'], 2)
        self.assertEqual(res.data['by_status']['rejected'], 0)