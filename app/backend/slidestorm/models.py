from django.db import models
import mongoengine as me

# Create your models here.
class Lobby(me.Document):
    lobby_code = me.IntField(required=True, unique=True, max_length=6)
    host_id = me.IntField(required=True)
    quiz_id = me.IntField(required=True)
    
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