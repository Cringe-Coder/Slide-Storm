from django.apps import AppConfig
from mongoengine import connect
import os

class SlidestormConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'slidestorm'

    def ready(self):
        mongo_uri = os.getenv("MONGO_URI", "mongodb://localhost:27017/slidestorm")
        connect(host=mongo_uri)