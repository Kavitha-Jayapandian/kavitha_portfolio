from rest_framework.routers import DefaultRouter

from .views import ProjectViewSet
from .views import ExperienceViewSet


router = DefaultRouter()
router.register("projects", ProjectViewSet, basename="project")
router.register("experiences", ExperienceViewSet, basename="experience")

urlpatterns = router.urls