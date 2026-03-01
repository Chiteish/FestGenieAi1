from fastapi import APIRouter, UploadFile, File, HTTPException
from fastapi.responses import JSONResponse
from app.services.whisper_service import transcribe_audio

# Create APIRouter instance
router = APIRouter()

# Allowed audio file extensions
ALLOWED_EXTENSIONS = {".wav", ".mp3", ".m4a"}


@router.get("/")
async def health_check():
    """
    Health check endpoint - verify backend is running
    """
    return {"message": "FestGenie AI Backend is running"}


@router.post("/transcribe")
async def transcribe_endpoint(file: UploadFile = File(...)):
    """
    Transcribe audio file using Whisper API.
    
    Accepts audio files in .wav, .mp3, or .m4a format.
    Returns the transcribed text from the audio file.
    """
    try:
        # Validate file extension
        file_extension = None
        if file.filename:
            # Extract file extension
            file_parts = file.filename.rsplit(".", 1)
            if len(file_parts) == 2:
                file_extension = "." + file_parts[1].lower()
        
        # Check if extension is allowed
        if not file_extension or file_extension not in ALLOWED_EXTENSIONS:
            raise HTTPException(
                status_code=400,
                detail=f"Invalid file type. Allowed formats: {', '.join(ALLOWED_EXTENSIONS)}"
            )
        
        # Call transcribe_audio service
        text = await transcribe_audio(file)
        
        # Return success response
        return JSONResponse(
            status_code=200,
            content={
                "success": True,
                "text": text
            }
        )
    
    except HTTPException:
        # Re-raise HTTPException to preserve status code
        raise
    except Exception as e:
        # Handle unexpected errors
        return JSONResponse(
            status_code=500,
            content={
                "success": False,
                "error": str(e)
            }
        )
