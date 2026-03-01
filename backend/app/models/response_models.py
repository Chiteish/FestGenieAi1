from pydantic import BaseModel
from typing import Optional

class TranscriptionResponse(BaseModel):
    text: str
    duration: Optional[float] = None
    language: Optional[str] = None
    
    class Config:
        json_schema_extra = {
            "example": {
                "text": "This is a transcribed text from audio",
                "duration": 10.5,
                "language": "en"
            }
        }
