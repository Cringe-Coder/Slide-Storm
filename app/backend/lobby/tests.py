from django.test import TestCase
from .models import User, Lobby
from django.http import Http404
from django.http import HttpResponse

# Create your tests here.
class db_testcase(TestCase):
    def setUp(self):
        User.objects.create(username = "amogus", passwd = "bogus", email = "amogus@bogus.ch")
        selectedplayer = User.objects.get(username = "amogus")
        Lobby.objects.create(lobbycode = 123456, player = selectedplayer)

    def test_user_add(self):
        try:
            user = User.objects.get(id = 1)
            lobby = Lobby.objects.get(lobbycode = 123456)
            lobby.player = user
        except:
            raise Http404("lobby not found")
        return HttpResponse(self)