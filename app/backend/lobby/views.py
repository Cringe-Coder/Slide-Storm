from django.http import HttpResponse
from django.http import Http404
from .models import Lobby

# Create your views here.
def lobby(request):
    try: 
        lobby = Lobby.objects.get(lobbycode = 123456)
    except:
        raise Http404("lobby does not exist")
    return HttpResponse(lobby)