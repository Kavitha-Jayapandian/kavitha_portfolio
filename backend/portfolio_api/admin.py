from django.contrib import admin

from .models import Project
from .models import Experience


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ("title", "category", "is_featured", "sort_order", "updated_at")
    list_filter = ("category", "is_featured")
    search_fields = ("title", "summary", "description")
    prepopulated_fields = {"slug": ("title",)}
    ordering = ("sort_order", "title")

@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    list_display = ("role", "organization", "category", "period", "sort_order")
    list_filter = ("category",)
    search_fields = ("role", "organization", "summary", "details")
    ordering = ("sort_order", "-id")