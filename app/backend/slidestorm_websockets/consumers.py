from channels.generic.websocket import AsyncWebsocketConsumer
import json

# websocket test endpoints
class LobbyConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.lobby_id = self.scope["url_route"]["kwargs"]["lobby_id"]
        self.group_name = f"lobby_{self.lobby_id}"

        await self.channel_layer.group_add(
            self.group_name,
            self.channel_name
        )

        await self.accept()

        await self.channel_layer.group_send(
            self.group_name,
            {
                "type": "player.joined",
                "lobby_id": self.lobby_id,
            }
        )

    async def disconnect(self, code):
        await self.channel_layer.group_send(
            self.group_name,
            {
                "type": "player.left",
                "lobby_id": self.lobby_id,
            }
        )
        await self.channel_layer.group_discard(self.group_name, self.channel_name)

    async def player_joined(self, event):
        await self.send(text_data=json.dumps({
            "message": f"A new player has joined lobby {event['lobby_id']}"
        }))

    async def player_left(self, event):
        await self.send(text_data=json.dumps({
            "message": f"A player has left lobby {event['lobby_id']}"
        }))