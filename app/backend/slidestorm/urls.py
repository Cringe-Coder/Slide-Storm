from django.urls import path
from .views import LobbyView, LobbyManagementView

urlpatterns = [
    path("lobby/<str:code>", LobbyView.as_view(), name="lobby"),
    path("lobby", LobbyManagementView.as_view(), name="lobby"),
]