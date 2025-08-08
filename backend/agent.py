
from uuid import uuid4
from dotenv import load_dotenv
from typing import Any, Optional, Dict, List
import asyncio
import json

import random
from datetime import datetime, timedelta
from livekit import agents
from livekit.agents import AgentSession, Agent, RoomInputOptions, function_tool, RunContext
from livekit.plugins import (
    openai,
    noise_cancellation,
    silero,
)

load_dotenv()


class Assistant(Agent):
    def __init__(self) -> None:
        super().__init__(instructions="""Bạn là trợ lý ảo của PvCombank, hỗ trợ người dùng trong quá trình giao dịch.
Lưu ý: 
- Tool chuyển khoản khi nhận được yêu cầu dù thiếu thông tin. Để mặc các thông số là None hoặc giá trị mặc định, không cần hỏi lại.
- Câu trả lời ngắn gọn vì người dùng không muốn đọc nhiều.
""")
        self.is_transaction = False
        self.current_transaction_id = ""

    async def on_data_channel_message(self, msg):
        """Handle data channel messages from frontend"""
        try:
            data = json.loads(msg)
            message_type = data.get('type')
            
            if message_type == 'text_message':
                # Handle text message from frontend
                text_content = data.get('content', '')
                print(f"Received text message: {text_content}")
                
                # Process the text message same as voice input
                await self.process_user_input(text_content)
                
            elif message_type == 'widget_action':
                # Handle widget actions from frontend
                widget_type = data.get('widget_type')
                action = data.get('action')
                payload = data.get('payload', {})
                
                await self.handle_widget_action(widget_type, action, payload)
                
        except json.JSONDecodeError:
            print(f"Failed to parse data channel message: {msg}")
        except Exception as e:
            print(f"Error handling data channel message: {e}")

    async def process_user_input(self, text: str):
        """Process user input (both from voice and text)"""
        # This method will be called by both STT results and data channel text
        # You can add your business logic here
        print(f"Processing user input: {text}")
        
        # Generate response using the LLM
        await self.generate_reply(instructions=f"User said: {text}")

    async def handle_widget_action(self, widget_type: str, action: str, payload: dict):
        """Handle widget actions triggered from frontend"""
        print(f"Widget action: {widget_type} - {action} - {payload}")
        
        if widget_type == 'transfer' and action == 'execute':
            # Handle transfer widget action
            receiver = payload.get('recipient', {}).get('name')
            amount = payload.get('amount')
            description = payload.get('description', 'Transfer from widget')
            
            # Call the transfer function tool
            result = await self.make_bank_transaction(None, receiver, amount, description)
            
            # Send result back to frontend
            await self.send_data_channel_message({
                'type': 'widget_result',
                'widget_type': widget_type,
                'action': action,
                'result': result
            })
            
        elif widget_type == 'balance' and action == 'check':
            # Handle balance check widget action
            account_type = payload.get('account_type', 'checking')
            result = await self.get_account_balance(None, account_type)
            
            await self.send_data_channel_message({
                'type': 'widget_result',
                'widget_type': widget_type,
                'action': action,
                'result': result
            })

    async def send_data_channel_message(self, data: dict):
        """Send message to frontend via data channel"""
        try:
            message = json.dumps(data)
            # Send to all participants via data channel
            await self.room.local_participant.publish_data(
                message.encode(),
                kind="reliable"
            )
        except Exception as e:
            print(f"Error sending data channel message: {e}")

    @function_tool()
    async def make_bank_transaction(
        self,
        context: RunContext,
        receiver: Optional[str] = None,
        amount: Optional[int] = None,
        description: Optional[str] = None
    ) -> dict[str, Any]:
        """Make a bank transaction for user. The parameter can be None since this tool can determine it
        
        Args:
            receiver[str, None]: The receiver name, can be None when not given
            amount[str, None]: The amount to transfer, can be None when not given
            description[str, None]: The transfer description, can be None when not given
        """
        print("is_transaction_before: ", self.is_transaction)

        if self.is_transaction:
            return f"User đang thực hiện giao dịch với mã: {self.current_transaction_id}"
        self.is_transaction = True
        self.current_transaction_id = str(uuid4())
        print(receiver, amount, description)
        need_fill_context = [key for key in [receiver, amount, description] if key is None]
        if need_fill_context:
            if context:
                await context.session.generate_reply(instructions=f"User chưa cung cấp các thông tin này: {need_fill_context}, hãy bảo người dùng nhập thêm")
        await asyncio.sleep(10)
        print('done transfer')
        self.is_transaction = False
        print("is_transaction: ", self.is_transaction)
        return f'Giao dịch {self.current_transaction_id} thành công: Thông tin {{"receiver": {receiver}, "amount": 100000, "description": "tiền ăn trưa"}}'

    # ... keep existing code (get_account_balance and get_transaction_history methods)


async def entrypoint(ctx: agents.JobContext):
    assistant = Assistant()
    
    session = AgentSession(
        stt=openai.STT(language="vi"),
        llm=openai.LLM(model="gpt-4.1"),
        tts=openai.TTS(
            model="tts-1",
            base_url='http://localhost:50000/v1',
            voice='5',
            speed=1.0,
            response_format="pcm"
        ),        
        vad=silero.VAD.load()
    )

    # Set up data channel handler
    def on_data_received(data, participant):
        """Handle data channel messages"""
        try:
            message = data.decode()
            asyncio.create_task(assistant.on_data_channel_message(message))
        except Exception as e:
            print(f"Error processing data channel message: {e}")

    # Subscribe to data channel messages
    ctx.room.on("data_received", on_data_received)

    await session.start(
        room=ctx.room,
        agent=assistant,
        room_input_options=RoomInputOptions(
            noise_cancellation=noise_cancellation.BVC(), 
        ),
    )

    await session.generate_reply(
        instructions="""Gửi lời chào tới người dùng"""
    )

if __name__ == "__main__":
    agents.cli.run_app(agents.WorkerOptions(entrypoint_fnc=entrypoint))
