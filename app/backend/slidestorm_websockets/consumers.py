from channels.generic.websocket import AsyncWebsocketConsumer

class LobbyConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        await self.accept()
        
    async def disconnect(self, code):
        pass
    
    async def receive(self, text_data = None, bytes_data = None):
        if text_data:
            await self.send(text_data=f"Echo: {text_data} Lobby ID: {self.scope['url_route']['kwargs']['lobby_id']}")