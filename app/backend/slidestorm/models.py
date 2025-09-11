from django.db import models
import mongoengine as me

# Create your models here.
class Lobby(me.Document):
    lobby_code = me.StringField(required=True, unique=True, max_length=6)
    
    meta = {
        "collection": "lobbies",
        "indexes": ["lobby_code"]
    }