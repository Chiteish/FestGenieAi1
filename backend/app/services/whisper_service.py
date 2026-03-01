import whisper
import tempfile
import os
from fastapi import UploadFile

# Load Whisper model once at module level
model = whisper.load_model("base")


async def transcribe_audio(file: UploadFile) -> str:
    """
    Transcribe audio file using local OpenAI Whisper.
    
    Args:
        file: Audio file uploaded by user
        
    Returns:
        Transcribed text from the audio file
        
    Raises:
        Exception: If transcription fails
    """
    try:
        # Read audio file content
        audio_bytes = await file.read()
        
        # Save to temporary file
        with tempfile.NamedTemporaryFile(delete=False, suffix=".mp3") as temp_file:
            temp_file.write(audio_bytes)
            temp_path = temp_file.name
        
        try:
            # Transcribe using local Whisper model
            result = model.transcribe(temp_path)
            
            # Return transcribed text
            return result["text"]
        finally:
            # Delete temporary file
            if os.path.exists(temp_path):
                os.remove(temp_path)
    
    except Exception as e:
        raise Exception(f"Transcription failed: {str(e)}")
