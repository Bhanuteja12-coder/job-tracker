from django.shortcuts import get_object_or_404
from django.db.models import Q
from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Job
from .serializers import JobSerializer

# Create your views here.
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
        
        serializer = JobSerializer(jobs, many=True)
        return Response(serializer.data)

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
