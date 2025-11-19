# Voice to Text Website

A simple, modern website to transcribe audio files using OpenAI's Whisper model locally.

## Features
- **Drag & Drop Interface**: Easy file upload.
- **Glassmorphism Design**: Premium UI with animations.
- **Local Processing**: Uses OpenAI Whisper running on your machine (no API keys required).
- **Auto Language Detection**: Automatically identifies the language of the audio.

## Prerequisites
- Python 3.11+
- `ffmpeg` (installed via Homebrew: `brew install ffmpeg`)

## Setup

1. **Install Dependencies**:
   ```bash
   # Create virtual environment
   python3 -m venv venv
   source venv/bin/activate
   
   # Install Python packages
   pip install fastapi uvicorn python-multipart openai-whisper
   ```

2. **Run the Backend**:
   ```bash
   source venv/bin/activate
   uvicorn backend.main:app --reload
   ```
   The server will start at `http://localhost:8000`.

3. **Open the Frontend**:
   Open `frontend/index.html` in your browser.

## Usage
1. Drag and drop an audio file (MP3, WAV, M4A) onto the card.
2. Wait for the transcription to complete.
3. View the detected language and transcribed text.
