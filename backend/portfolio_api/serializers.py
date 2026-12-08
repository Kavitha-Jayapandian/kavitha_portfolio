from rest_framework import serializers

from .models import Project


class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = [
            "id",
            "title",
            "slug",
            "category",
            "summary",
            "description",
            "tech_stack",
            "github_url",
            "live_url",
            "is_featured",
            "sort_order",
        ]