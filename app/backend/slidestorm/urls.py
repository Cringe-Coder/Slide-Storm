from django.urls import path
from .views import LobbyView

urlpatterns = [
    path("lobby/<str:code>", LobbyView.as_view(), name="lobby"),
    path("lobby", LobbyView.as_view(), name="lobby")
]