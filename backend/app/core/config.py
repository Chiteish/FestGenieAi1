import os
from dotenv import load_dotenv

# Load environment variables from .env file in backend root
load_dotenv()


class Settings:
    """
    Configuration settings for FestGenie AI Backend.
    Reads configuration from environment variables loaded from .env file.
    """
    
    def __init__(self):
        """
        Initialize settings by reading environment variables.
        Raises ValueError if required variables are missing.
        """
        # Read HuggingFace API Key (required)
        self.HF_API_KEY = os.getenv("HF_API_KEY")
        if not self.HF_API_KEY:
            raise ValueError(
                "HF_API_KEY environment variable is not set. "
                "Please add HF_API_KEY to your .env file in the backend root directory."
            )
        
        # Whisper model URL from HuggingFace model hub
        self.WHISPER_MODEL_URL = "https://api-inference.huggingface.co/models/openai/whisper-small"


# Create settings instance
settings = Settings()
