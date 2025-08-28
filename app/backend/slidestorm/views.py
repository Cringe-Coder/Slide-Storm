from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response

class LobbyView(APIView):
    def get(self, request, code):
        return Response({}, status=200)
    
    def post(self, request, code):
        return Response({}, status=200)