# import json
# from channels.generic.websocket import AsyncWebsocketConsumer


# class CallConsumer(AsyncWebsocketConsumer):
#     """
#     Handles WebRTC signaling for video calls.
    
#     Messages handled:
#     - register_role: Identify as Doctor/Patient
#     - offer: WebRTC offer
#     - answer: WebRTC answer
#     - ice: ICE candidates
#     """

#     async def connect(self):
#         self.room_id = self.scope["url_route"]["kwargs"]["room_id"]
#         self.room_group_name = f"call_{self.room_id}"
#         self.role = None  # Will be set via register_role

#         # Join room group
#         await self.channel_layer.group_add(
#             self.room_group_name,
#             self.channel_name
#         )

#         await self.accept()
#         print(f"✅ Call Consumer connected to room: {self.room_id}")

#         # Notify others that someone joined
#         await self.channel_layer.group_send(
#             self.room_group_name,
#             {
#                 "type": "user_joined",
#                 "sender_channel": self.channel_name,
#             }
#         )

#     async def disconnect(self, close_code):
#         # Leave room group
#         await self.channel_layer.group_discard(
#             self.room_group_name,
#             self.channel_name
#         )
#         print(f"❌ Call Consumer disconnected from room: {self.room_id}")

#     async def receive(self, text_data):
#         """
#         Handle incoming messages from WebSocket
#         """
#         data = json.loads(text_data)

#         # Register role (Doctor or Patient)
#         if data.get("type") == "register_role":
#             self.role = data.get("role")
#             print(f"🔑 User registered as: {self.role} in room {self.room_id}")
#             return

#         # WebRTC signaling (offer, answer, ice)
#         if data.get("type") in ["offer", "answer", "ice"]:
#             await self.channel_layer.group_send(
#                 self.room_group_name,
#                 {
#                     "type": "webrtc_signal",
#                     "message": data,
#                     "sender_channel": self.channel_name,
#                 }
#             )
#             return

#     async def user_joined(self, event):
#         """
#         Notify this user that someone joined the room
#         """
#         # Don't send to self
#         if self.channel_name == event["sender_channel"]:
#             return

#         await self.send(text_data=json.dumps({
#             "type": "user-joined"
#         }))

#     async def webrtc_signal(self, event):
#         """
#         Forward WebRTC signaling messages
#         """
#         # Don't send to self
#         if self.channel_name == event["sender_channel"]:
#             return

#         await self.send(text_data=json.dumps(event["message"]))

import json
import asyncio
import websockets
from channels.generic.websocket import AsyncWebsocketConsumer
from django.conf import settings

# class CallConsumer(AsyncWebsocketConsumer):
#     """
#     Handles WebRTC signaling for video calls.
#     """
#     async def connect(self):
#         self.room_id = self.scope["url_route"]["kwargs"]["room_id"]
#         self.room_group_name = f"call_{self.room_id}"
#         self.role = None 

#         await self.channel_layer.group_add(self.room_group_name, self.channel_name)
#         await self.accept()
        
#         # Notify others in the room
#         await self.channel_layer.group_send(
#             self.room_group_name,
#             {"type": "user_joined", "sender_channel": self.channel_name}
#         )
#         print(f"✅ Call Consumer connected: Room {self.room_id}")

#     async def disconnect(self, close_code):
#         await self.channel_layer.group_discard(self.room_group_name, self.channel_name)
#         print(f"❌ Call Consumer disconnected: Room {self.room_id}")

#     async def receive(self, text_data):
#         data = json.loads(text_data)
#         m_type = data.get("type")

#         if m_type == "register_role":
#             self.role = data.get("role")
#             print(f"🔑 Call Role: {self.role}")
#             return

#         if m_type in ["offer", "answer", "ice"]:
#             await self.channel_layer.group_send(
#                 self.room_group_name,
#                 {
#                     "type": "webrtc_signal",
#                     "message": data,
#                     "sender_channel": self.channel_name,
#                 }
#             )

#     async def user_joined(self, event):
#         if self.channel_name != event["sender_channel"]:
#             await self.send(text_data=json.dumps({"type": "user-joined"}))

#     async def webrtc_signal(self, event):
#         if self.channel_name != event["sender_channel"]:
#             await self.send(text_data=json.dumps(event["message"]))

   
# async def receive(self, text_data):
#     data = json.loads(text_data)
#     m_type = data.get("type")

#     # Handle Chat Messages
#     if m_type == "chat":
#         await self.channel_layer.group_send(
#             self.room_group_name,
#             {
#                 "type": "room_message",  # This MUST match the method name below
#                 "message": data,
#                 "sender_channel": self.channel_name
#             }
#         )
#         return

#     # Handle WebRTC (Offer, Answer, ICE)
#     if m_type in ["offer", "answer", "ice"]:
#         await self.channel_layer.group_send(
#             self.room_group_name,
#             {
#                 "type": "webrtc_signal",
#                 "message": data,
#                 "sender_channel": self.channel_name,
#             }
#         )

#     # This method actually sends the chat to the other users' browsers
# async def room_message(self, event):
#     # Only send to the browser if it's NOT the person who sent it
#     # (Because your React code already adds the message locally for the sender)
#     if self.channel_name != event.get("sender_channel"):
#         await self.send(text_data=json.dumps(event["message"]))

# async def webrtc_signal(self, event):
#     if self.channel_name != event["sender_channel"]:
#         await self.send(text_data=json.dumps(event["message"]))

class CallConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.room_id = self.scope["url_route"]["kwargs"]["room_id"]
        self.room_group_name = f"call_{self.room_id}"
        self.role = None 

        await self.channel_layer.group_add(self.room_group_name, self.channel_name)
        await self.accept()
        print(f"✅ Call Consumer connected: Room {self.room_id}")

    async def disconnect(self, close_code):
        await self.channel_layer.group_discard(self.room_group_name, self.channel_name)
        print(f"❌ Call Consumer disconnected")

    async def receive(self, text_data):
        data = json.loads(text_data)
        m_type = data.get("type")

        # 1. Handle Role Registration
        if m_type == "register_role":
            self.role = data.get("role")
            print(f"🔑 Role Registered: {self.role}")
            return

        # 2. Handle Chat Messages
        if m_type == "chat":
            print(f"💬 Chat from {self.role}: {data.get('text')}")
            await self.channel_layer.group_send(
                self.room_group_name,
                {
                    "type": "room_message", # Calls the method below
                    "message": data,
                    "sender_channel": self.channel_name
                }
            )
            return

        # 3. Handle WebRTC Signaling (offer, answer, ice)
        if m_type in ["offer", "answer", "ice"]:
            await self.channel_layer.group_send(
                self.room_group_name,
                {
                    "type": "webrtc_signal", # Calls the method below
                    "message": data,
                    "sender_channel": self.channel_name,
                }
            )

    # This handles the actual delivery of chat messages
    async def room_message(self, event):
        # Prevent sending the message back to the person who typed it
        if self.channel_name != event.get("sender_channel"):
            await self.send(text_data=json.dumps(event["message"]))

    # This handles the actual delivery of WebRTC signals
    async def webrtc_signal(self, event):
        if self.channel_name != event.get("sender_channel"):
            await self.send(text_data=json.dumps(event["message"]))

    # This handles the user joined notification
    async def user_joined(self, event):
        if self.channel_name != event["sender_channel"]:
            await self.send(text_data=json.dumps({"type": "user-joined"}))


class STTConsumer(AsyncWebsocketConsumer):
    """
    STT Consumer - Fixes 'extra_headers' and handles Opus audio.
    """
    async def connect(self):
        self.room_id = self.scope["url_route"]["kwargs"]["room_id"]
        self.room_group_name = f"stt_{self.room_id}"
        self.role = None
        self.deepgram_ws = None
        self.deepgram_listener = None

        await self.channel_layer.group_add(self.room_group_name, self.channel_name)
        await self.accept()
        print(f"✅ STT Consumer connected: Room {self.room_id}")

    async def disconnect(self, close_code):
        await self.channel_layer.group_discard(self.room_group_name, self.channel_name)
        if self.deepgram_ws:
            await self.deepgram_ws.close()
        if self.deepgram_listener:
            self.deepgram_listener.cancel()
        print(f"❌ STT Consumer disconnected")

    async def receive(self, text_data=None, bytes_data=None):
        if text_data:
            data = json.loads(text_data)
            if data.get("type") == "register_role":
                self.role = data.get("role")
                await self.connect_to_deepgram()
        
        if bytes_data and self.deepgram_ws and self.deepgram_ws.open:
            await self.deepgram_ws.send(bytes_data)

    async def connect_to_deepgram(self):
        # Using encoding=opus because React MediaRecorder sends webm/opus
        deepgram_url = (
            "wss://api.deepgram.com/v1/listen"
            "?model=nova-2&punctuate=true&interim_results=true&encoding=opus&sample_rate=48000"
        )
        
        # VERSION FIX: Ensure you ran 'pip install "websockets>=11.0,<13.0"'
        try:
            self.deepgram_ws = await websockets.connect(
                deepgram_url,
                extra_headers={"Authorization": f"Token {settings.DEEPGRAM_API_KEY}"}
            )
            self.deepgram_listener = asyncio.create_task(self.listen_to_deepgram())
            print(f"🚀 Deepgram Live connected for {self.role}")
        except Exception as e:
            print(f"❌ Deepgram Auth Error: {e}")
            
    # consumers.py

# async def connect_to_deepgram(self):
#     # Change encoding to linear16 because you are sending Int16Array (PCM)
#     deepgram_url = (
#         "wss://api.deepgram.com/v1/listen"
#         "?model=nova-2&punctuate=true&interim_results=true"
#         "&encoding=linear16&sample_rate=16000&channels=1"
#     )
    
#     try:
#         self.deepgram_ws = await websockets.connect(
#             deepgram_url,
#             extra_headers={"Authorization": f"Token {settings.DEEPGRAM_API_KEY}"}
#         )
#         self.deepgram_listener = asyncio.create_task(self.listen_to_deepgram())
#         print(f"🚀 Deepgram PCM stream connected for {self.role}")
#     except Exception as e:
#         print(f"❌ Deepgram Auth Error: {e}")

    async def listen_to_deepgram(self):
        try:
            async for message in self.deepgram_ws:
                data = json.loads(message)
                if "channel" in data:
                    transcript = data["channel"]["alternatives"][0].get("transcript", "")
                    if transcript:
                        # Broadcast to both users in the room
                        await self.channel_layer.group_send(
                            self.room_group_name,
                            {
                                "type": "broadcast_transcript",
                                "speaker": self.role,
                                "text": transcript,
                                "is_final": data.get("is_final", False)
                            }
                        )
        except Exception as e:
            print(f"Deepgram Loop Error: {e}")

    async def broadcast_transcript(self, event):
        # Format for React frontend
        await self.send(text_data=json.dumps({
            "type": "transcript",
            "is_final": event["is_final"],
            "speaker_id": 0 if event["speaker"] == "Doctor" else 1,
            "text": event["text"]
        }))

    # In your Django Consumer
async def receive(self, text_data):
    data = json.loads(text_data)
    # Broadcast EVERYTHING received to the room group
    await self.channel_layer.group_send(
        self.room_group_name,
        {
            "type": "room_message", # This matches the method name below
            "message": data
        }
    )

async def room_message(self, event):
    # Send the message to the WebSocket
    await self.send(text_data=json.dumps(event["message"]))