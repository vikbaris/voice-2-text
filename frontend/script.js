const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const loading = document.getElementById('loading');
const resultCard = document.getElementById('result-card');
const transcriptionText = document.getElementById('transcription-text');
const languageBadge = document.getElementById('language-badge');
const copyBtn = document.getElementById('copy-btn');

// Trigger file input on click
dropZone.addEventListener('click', () => fileInput.click());

// Drag and Drop events
dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('drag-over');
});

dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('drag-over');
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('drag-over');
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFile(files[0]);
    }
});

// File input change
fileInput.addEventListener('change', (e) => {
    if (fileInput.files.length > 0) {
        handleFile(fileInput.files[0]);
    }
});

// Handle File Upload
async function handleFile(file) {
    // Reset UI
    resultCard.style.display = 'none';
    loading.style.display = 'block';
    dropZone.style.display = 'none';

    const formData = new FormData();
    formData.append('file', file);

    try {
        const response = await fetch('http://localhost:8000/transcribe', {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            throw new Error('Upload failed');
        }

        const data = await response.json();
        
        // Show Result
        transcriptionText.textContent = data.text;
        languageBadge.textContent = `Detected: ${data.language}`;
        
        loading.style.display = 'none';
        dropZone.style.display = 'block'; // Allow new upload
        resultCard.style.display = 'block';

    } catch (error) {
        console.error(error);
        alert('An error occurred during transcription.');
        loading.style.display = 'none';
        dropZone.style.display = 'block';
    }
}

// Copy to Clipboard
copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(transcriptionText.textContent).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
            copyBtn.textContent = originalText;
        }, 2000);
    });
});
