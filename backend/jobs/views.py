from django.shortcuts import get_object_or_404
from django.db.models import Q, Count
from django.db.models.functions import Lower
from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.pagination import PageNumberPagination

from .models import Job
from .serializers import JobSerializer

# Create your views here.
ORDERING = {
    'newest': ['-created_at', '-id'],
    'oldest': ['created_at', 'id'],
    'company': [Lower('company').asc(), 'id'],
    '-company': [Lower('company').desc(), '-id'],
}

class JobPagination(PageNumberPagination):
    page_size = 5

@api_view(['GET', 'POST'])
def job_list(request):
    if request.method == 'GET':
        jobs = Job.objects.all()
        
        status_param = request.query_params.get('status', '')
        search = request.query_params.get('search', '').strip()
        
        if status_param:
            if status_param not in Job.Status.values:
                return Response(
                    {'status': 'Invalid status.'},
                    status=status.HTTP_400_BAD_REQUEST,
                )
            jobs = jobs.filter(status=status_param)
        
        if search:
            jobs = jobs.filter(
                Q(company__icontains=search) |
                Q(role__icontains=search) |
                Q(location__icontains=search)
            )
        
        ordering = request.query_params.get('ordering', 'newest')
        if ordering not in ORDERING:
            return Response(
                {'ordering': 'invalid ordering'},
                status=status.HTTP_400_BAD_REQUEST,
            )
        jobs = jobs.order_by(*ORDERING[ordering])
        
        paginator = JobPagination()
        page = paginator.paginate_queryset(jobs, request)
        serializer = JobSerializer(page, many=True)
        return paginator.get_paginated_response(serializer.data)

    serializer = JobSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    serializer.save()
    return Response(serializer.data, status=status.HTTP_201_CREATED)

@api_view(['GET', 'PUT', 'PATCH', 'DELETE'])
def job_detail(request, pk):
    job = get_object_or_404(Job, pk=pk)
    
    if request.method == 'GET':
        return Response(JobSerializer(job).data)
    
    if request.method == 'DELETE':
        job.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
    
    partial = request.method == 'PATCH'
    serializer = JobSerializer(job, data = request.data, partial=partial)
    serializer.is_valid(raise_exception=True)
    serializer.save()
    return Response(serializer.data)

@api_view(['GET'])
def job_stats(request):
    rows = Job.objects.order_by().values('status').annotate(total=Count('id'))
    counts = {row['status']: row['total'] for row in rows}
    by_status = {value: counts.get(value, 0) for value in Job.Status.values}
    
    return Response({
        'total': sum(by_status.values()),
        'by_status': by_status,
        'recent': JobSerializer(Job.objects.all()[:3], many=True).data,
    })