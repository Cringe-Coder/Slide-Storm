from django.db import models
import mongoengine as me

# Create your models here.
class Player(me.EmbeddedDocument):
    player_uuid = me.StringField(required=True)
    username = me.StringField(required=True)

class Lobby(me.Document):
    lobby_code = me.IntField(required=True, unique=True, min_value=100000, max_value=999999)
    host_id = me.IntField(required=True)
    quiz_id = me.IntField(required=True)
    players = me.EmbeddedDocumentListField(Player, default=[])
    
    meta = {
        "collection": "lobbies",
        "indexes": ["lobby_code"]
    }
    
    @classmethod
    def generate_unique_code(cls):
        import random
        while True:
            lobby_code = random.randint(100000, 999999)
            if not cls.objects.filter(lobby_code = lobby_code):
                return lobby_code