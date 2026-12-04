from django.urls import path
from . import views

urlpatterns = [
    path("health/", views.health_check, name="health_check"),
    path("translate/", views.translate_code_view, name="translate_code"),
    path("execute/", views.execute_code_view, name="execute_code"),
    path("debug/", views.debug_code_view, name="debug_code"),
]