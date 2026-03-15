let uploadedFile = null;

// File upload handling
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('resumeFile');
const fileName = document.getElementById('fileName');

dropZone.addEventListener('click', () => fileInput.click());

dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
});

dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('dragover');
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    const files = e.dataTransfer.files;
    if (files.length) handleFile(files[0]);
});

fileInput.addEventListener('change', (e) => {
    if (e.target.files.length) handleFile(e.target.files[0]);
});

function handleFile(file) {
    if (!file.name.match(/\.(pdf|docx)$/i)) {
        alert('Please upload a PDF or DOCX file');
        return;
    }
    uploadedFile = file;
    fileName.textContent = `Selected: ${file.name}`;
}

// Analysis functions
function analyzeMatch() {
    if (!uploadedFile) {
        alert('Please upload a resume first');
        return;
    }

    const jobDesc = document.getElementById('jobDescription').value.trim();
    if (!jobDesc) {
        alert('Please paste a job description');
        return;
    }

    // TODO: Connect to backend
    showResults('Match analysis coming soon...\n\nResume: ' + uploadedFile.name + '\nJob description: ' + jobDesc.length + ' characters');
}

function generateCoverLetter() {
    if (!uploadedFile) {
        alert('Please upload a resume first');
        return;
    }

    const jobDesc = document.getElementById('jobDescription').value.trim();
    if (!jobDesc) {
        alert('Please paste a job description');
        return;
    }

    // TODO: Connect to backend
    showResults('Cover letter generation coming soon...');
}

function showResults(text) {
    const section = document.getElementById('resultsSection');
    const content = document.getElementById('resultsContent');
    content.textContent = text;
    section.hidden = false;
    section.scrollIntoView({ behavior: 'smooth' });
}
