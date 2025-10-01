from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from slidestorm.models import Lobby, Player
import uuid

class LobbyView(APIView):
    def get(self, request, code):
        try:
            lobby = Lobby.objects.get(lobby_code=code)
            return Response({}, status=200)
        except:
            return Response({""}, status=400)
        
        
    def post(self, request, code):
        username = request.data.get("username")
        if not username:
            return Response({"detail": "Username is required."}, status=400)
        
        try:
            lobby = Lobby.objects.get(lobby_code=code)
        except:
            return Response({"Lobby does not exist"}, status=400)
        
        user_uuid = str(uuid.uuid4())
        
        new_player = Player(
            player_uuid=user_uuid,
            username=username
        )
        
        lobby.update(push__players=new_player)
        
        return Response({"uuid": user_uuid}, status=200)
    
class LobbyManagementView(APIView):
    def post(self, request):
        host_id = request.data.get("host_id")
        quiz_id = request.data.get("quiz_id")
        lobby_code = Lobby.generate_unique_code()
        
        lobby = Lobby(lobby_code=lobby_code, quiz_id=quiz_id, host_id=host_id)
        lobby.save()
        return Response({"lobby_code": lobby_code}, status=200)