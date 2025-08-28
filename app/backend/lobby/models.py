from django.db import models

# Create your models here.
class User(models.Model):
    username = models.CharField(max_length=50)
    passwd = models.CharField(max_length=100)
    email = models.EmailField()

class Lobby(models.Model):
    lobbycode = models.IntegerField()
    player = models.ForeignKey(User, on_delete=models.CASCADE)
