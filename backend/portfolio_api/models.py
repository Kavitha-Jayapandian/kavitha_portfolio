from django.db import models


class Project(models.Model):
    class Category(models.TextChoices):
        SOFTWARE = "software", "Software Development"
        EMBEDDED = "embedded", "Embedded & Core"
        HYBRID = "hybrid", "Software + Embedded"

    title = models.CharField(max_length=120)
    slug = models.SlugField(unique=True)
    category = models.CharField(max_length=20, choices=Category.choices)
    summary = models.CharField(max_length=280)
    description = models.TextField()
    tech_stack = models.JSONField(default=list, blank=True)
    github_url = models.URLField(blank=True)
    live_url = models.URLField(blank=True)
    is_featured = models.BooleanField(default=False)
    sort_order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["sort_order", "title"]

    def __str__(self):
        return self.title