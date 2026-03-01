# FestGenieAI Backend

Backend service for FestGenieAI - Event planning with AI-powered Whisper transcription.

## Project Structure

```
backend/
├── app/
│   ├── main.py              # FastAPI application entry point
│   ├── api/
│   │   └── routes.py        # API endpoints
│   ├── services/
│   │   └── whisper_service.py   # Whisper transcription service
│   ├── core/
│   │   └── config.py        # Configuration and environment variables
│   ├── models/
│   │   └── response_models.py   # Pydantic response models
│   └── utils/               # Utility functions
├── uploads/                 # Directory for uploaded files
├── requirements.txt         # Python dependencies
├── .env                     # Environment variables
└── README.md               # This file
```

## Setup

### Requirements
- Python 3.8+
- pip or poetry

### Installation

1. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Configure environment variables:
```bash
cp .env.example .env
# Edit .env and add your OpenAI API key
```

### Running the Server

```bash
python app/main.py
```

Or using uvicorn directly:
```bash
uvicorn app.main:app --reload
```

The API will be available at `http://localhost:8000`
API documentation at `http://localhost:8000/docs`

## API Endpoints

- `POST /api/transcribe` - Transcribe audio file using Whisper
- `GET /health` - Health check endpoint

## Environment Variables

- `OPENAI_API_KEY` - Your OpenAI API key for Whisper
- `DEBUG` - Enable debug mode
- `CORS_ORIGINS` - Allowed CORS origins
- `UPLOAD_DIR` - Directory for file uploads
- `MAX_UPLOAD_SIZE` - Maximum upload file size in bytes
