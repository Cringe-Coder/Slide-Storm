from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from slidestorm.models import Lobby
import logging

class LobbyView(APIView):
    def get(self, request, code):
        logger = logging.getLogger("file")
        if (Lobby.objects(lobby_code=code)):
            logger.debug("Sucessfully joined")
            return Response({}, status=200)
        logger.debug("Failed to join")
        return Response({}, status=404)

    def post(self, request):
        host_id = request.data.get("host_id")
        quiz_id = request.data.get("quiz_id")
        lobby_code = Lobby.generate_unique_code()
        
        lobby = Lobby(lobby_code=lobby_code, quiz_id=quiz_id, host_id=host_id)
        lobby.save()
        return Response({"lobby_code": lobby_code}, status=200)