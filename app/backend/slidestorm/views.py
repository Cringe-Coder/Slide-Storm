from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from slidestorm.models import Lobby

class LobbyView(APIView):
    def get(self, request, code):
        if (Lobby.objects(lobby_code=code)):
            return Response({}, status=200)
        return Response({}, status=404)

    def post(self, request, code):
        lobby = Lobby(lobby_code=code)
        lobby.save()
        return Response({}, status=200)