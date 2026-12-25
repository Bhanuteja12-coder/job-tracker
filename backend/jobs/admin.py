from django.contrib import admin
from .models import Job
# Register your models here.
@admin.register(Job)
class JobAdmin(admin.ModelAdmin):
    list_display = ['company', 'role', 'status', 'created_at']
    list_filter = ['status']
    search_fields = ['company', 'role']