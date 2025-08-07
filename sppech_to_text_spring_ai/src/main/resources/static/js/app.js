class VideoToTextUI {
    constructor() {
        this.currentFile = null;
        this.transcript = '';
        this.isProcessing = false;
        this.isFileSelectionInProgress = false;
        
        this.uploadArea = document.getElementById('uploadArea');
        this.fileInput = document.getElementById('fileInput');
        this.fileInfo = document.getElementById('fileInfo');
        this.fileName = document.getElementById('fileName');
        this.fileSize = document.getElementById('fileSize');
        this.videoPreview = document.getElementById('videoPreview');
        this.processBtn = document.getElementById('processBtn');
        this.progressContainer = document.getElementById('progressContainer');
        this.progressFill = document.getElementById('progressFill');
        this.progressText = document.getElementById('progressText');
        this.status = document.getElementById('status');
        this.transcriptDiv = document.getElementById('transcript');
        this.removeBtn = document.getElementById('removeBtn');
        this.clearBtn = document.getElementById('clearBtn');
        this.copyBtn = document.getElementById('copyBtn');
        this.errorMessage = document.getElementById('errorMessage');
        
        this.initializeEventListeners();
    }
    
    initializeEventListeners() {
        // File upload events - prevent double triggering
        this.uploadArea.addEventListener('click', (e) => {
            // Only trigger if clicking on the upload area or its direct children
            if (e.target === this.uploadArea || 
                e.target.classList.contains('upload-icon') || 
                e.target.classList.contains('upload-text') || 
                e.target.classList.contains('upload-subtext')) {
                
                if (!this.isFileSelectionInProgress) {
                    this.isFileSelectionInProgress = true;
                    this.fileInput.click();
                }
            }
        });
        
        // Direct file input click as fallback
        this.fileInput.addEventListener('click', (e) => {
            if (!this.isFileSelectionInProgress) {
                this.isFileSelectionInProgress = true;
            }
        });
        
        this.fileInput.addEventListener('change', (e) => {
            this.handleFileSelect(e.target.files[0]);
        });
        
        // Drag and drop events
        this.uploadArea.addEventListener('dragover', (e) => this.handleDragOver(e));
        this.uploadArea.addEventListener('dragleave', (e) => this.handleDragLeave(e));
        this.uploadArea.addEventListener('drop', (e) => this.handleDrop(e));
        
        // Button events
        this.processBtn.addEventListener('click', () => this.processVideo());
        this.removeBtn.addEventListener('click', () => this.removeFile());
        this.clearBtn.addEventListener('click', () => this.clearTranscript());
        this.copyBtn.addEventListener('click', () => this.copyToClipboard());
        
        // Prevent default drag behaviors on document
        document.addEventListener('dragover', (e) => e.preventDefault());
        document.addEventListener('drop', (e) => e.preventDefault());
    }
    
    handleDragOver(e) {
        e.preventDefault();
        this.uploadArea.classList.add('dragover');
    }
    
    handleDragLeave(e) {
        e.preventDefault();
        this.uploadArea.classList.remove('dragover');
    }
    
    handleDrop(e) {
        e.preventDefault();
        e.stopPropagation();
        this.uploadArea.classList.remove('dragover');
        const files = e.dataTransfer.files;
        if (files.length > 0 && !this.isFileSelectionInProgress) {
            this.isFileSelectionInProgress = true;
            this.handleFileSelect(files[0]);
        }
    }
    
    handleFileSelect(file) {
        if (!file) {
            this.isFileSelectionInProgress = false;
            return;
        }
        
        // Check for supported file types
        const supportedTypes = ['video/mp4', 'audio/mp3', 'audio/wav', 'audio/mp4'];
        if (!supportedTypes.includes(file.type)) {
            this.showError('Please select a supported file type (MP4, MP3, WAV).');
            this.isFileSelectionInProgress = false;
            return;
        }
        
        if (file.size > 500 * 1024 * 1024) { // 500MB limit
            this.showError('File size must be less than 500MB.');
            this.isFileSelectionInProgress = false;
            return;
        }
        
        this.currentFile = file;
        this.displayFileInfo();
        this.hideError();
        this.isFileSelectionInProgress = false;
    }
    
    displayFileInfo() {
        this.fileName.textContent = this.currentFile.name;
        this.fileSize.textContent = this.formatFileSize(this.currentFile.size);
        
        // Show video preview for video files
        if (this.currentFile.type.startsWith('video/')) {
            const videoURL = URL.createObjectURL(this.currentFile);
            this.videoPreview.innerHTML = `
                <video controls>
                    <source src="${videoURL}" type="${this.currentFile.type}">
                    Your browser does not support the video tag.
                </video>
            `;
        } else {
            this.videoPreview.innerHTML = `
                <div style="padding: 20px; background: #f8f9fa; border-radius: 8px;">
                    <div style="font-size: 2em; margin-bottom: 10px;">🎵</div>
                    <div>Audio File: ${this.currentFile.name}</div>
                </div>
            `;
        }
        
        // Update UI
        this.uploadArea.classList.add('has-file');
        this.fileInfo.classList.add('show');
        this.removeBtn.disabled = false;
        this.status.textContent = 'File ready for processing';
        this.status.className = 'status idle';
    }
    
    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
    
    async processVideo() {
        if (!this.currentFile) {
            this.showError('Please select a file first.');
            return;
        }
        
        this.isProcessing = true;
        this.updateProcessingUI();
        
        try {
            // Create FormData for file upload
            const formData = new FormData();
            formData.append('video', this.currentFile);
            
            // Send to Spring Boot backend
            await this.sendToBackend(formData);
            
        } catch (error) {
            console.error('Processing error:', error);
            this.showError('Failed to process file. Please try again.');
            this.isProcessing = false;
            this.updateProcessingUI();
        }
    }
    
    async sendToBackend(formData) {
        const BACKEND_URL = '/api/video-to-text';
        
        // Start simulated progress after a small delay
        setTimeout(() => {
            this.startProgressSimulation();
        }, 500);
        
        try {
            const response = await fetch(BACKEND_URL, {
                method: 'POST',
                body: formData
            });
            
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
            }
            
            const result = await response.json();
            this.handleBackendResponse(result);
            
        } catch (error) {
            console.error('Backend error:', error);
            throw error;
        } finally {
            // Stop progress simulation
            this.stopProgressSimulation();
        }
    }
    
    handleBackendResponse(result) {
        if (result.success) {
            this.setTranscript(result.transcript || '');
            this.completeProcessing();
        } else {
            throw new Error(result.error || 'Unknown error occurred');
        }
    }
    
    updateProcessingUI() {
        if (this.isProcessing) {
            this.processBtn.textContent = 'Processing...';
            this.processBtn.classList.add('processing');
            this.processBtn.disabled = true;
            
            // Show file size in status for larger files
            const fileSizeMB = this.currentFile ? (this.currentFile.size / (1024 * 1024)).toFixed(1) : 0;
            const fileSizeText = fileSizeMB > 1 ? ` (${fileSizeMB}MB)` : '';
            this.status.textContent = `Processing file with Spring AI${fileSizeText}...`;
            this.status.className = 'status processing';
            this.progressContainer.classList.add('show');
            this.updateProgress(0, 'Starting...');
            
            // Stop any existing progress simulation
            if (this.progressInterval) {
                clearInterval(this.progressInterval);
                this.progressInterval = null;
            }
        } else {
            this.processBtn.textContent = 'Extract Audio & Convert to Text';
            this.processBtn.classList.remove('processing');
            this.processBtn.disabled = false;
            this.progressContainer.classList.remove('show');
            
            // Stop progress simulation
            if (this.progressInterval) {
                clearInterval(this.progressInterval);
                this.progressInterval = null;
            }
        }
    }
    
    updateProgress(percent, message = 'Processing...') {
        this.progressFill.style.width = `${percent}%`;
        this.progressText.textContent = `${message} (${percent}%)`;
    }
    
    completeProcessing() {
        this.isProcessing = false;
        this.updateProcessingUI();
        this.status.textContent = 'Processing complete!';
        this.status.className = 'status complete';
        
        setTimeout(() => {
            this.status.textContent = 'Ready for another file';
            this.status.className = 'status idle';
        }, 3000);
    }
    
    removeFile() {
        this.currentFile = null;
        this.fileInput.value = '';
        this.uploadArea.classList.remove('has-file');
        this.fileInfo.classList.remove('show');
        this.videoPreview.innerHTML = '';
        this.removeBtn.disabled = true;
        this.status.textContent = 'Select an MP4 file to get started';
        this.status.className = 'status idle';
        this.hideError();
    }
    
    clearTranscript() {
        this.transcript = '';
        this.updateTranscript();
    }
    
    updateTranscript() {
        if (this.transcript.trim()) {
            this.transcriptDiv.textContent = this.transcript;
            this.transcriptDiv.classList.remove('empty');
            this.clearBtn.disabled = false;
            this.copyBtn.disabled = false;
        } else {
            this.transcriptDiv.textContent = 'Transcribed text will appear here...';
            this.transcriptDiv.classList.add('empty');
            this.clearBtn.disabled = true;
            this.copyBtn.disabled = true;
        }
    }
    
    async copyToClipboard() {
        try {
            await navigator.clipboard.writeText(this.transcript);
            const originalText = this.copyBtn.textContent;
            this.copyBtn.textContent = 'Copied!';
            setTimeout(() => {
                this.copyBtn.textContent = originalText;
            }, 2000);
        } catch (error) {
            console.error('Failed to copy text:', error);
            this.showError('Failed to copy text to clipboard');
        }
    }
    
    showError(message) {
        this.errorMessage.textContent = message;
        this.errorMessage.style.display = 'block';
        this.status.textContent = 'Error occurred';
        this.status.className = 'status error';
    }
    
    hideError() {
        this.errorMessage.style.display = 'none';
    }
    
    // Public methods for backend integration
    setTranscript(text) {
        this.transcript = text;
        this.updateTranscript();
    }
    
    appendTranscript(text) {
        this.transcript += text;
        this.updateTranscript();
    }
    
    getTranscript() {
        return this.transcript;
    }
    
    getCurrentFile() {
        return this.currentFile;
    }
    
    // Progress simulation methods
    startProgressSimulation() {
        const fileSize = this.currentFile ? this.currentFile.size : 1024 * 1024; // Default 1MB
        const fileSizeMB = fileSize / (1024 * 1024);
        
        // Calculate realistic progress based on file size
        // Smaller files process faster, larger files take more time
        let progressSpeed;
        let incrementSize;
        
        if (fileSizeMB <= 1) {
            // Small files (≤1MB): Fast processing
            progressSpeed = 100; // 100ms intervals
            incrementSize = 8; // 8% per step
        } else if (fileSizeMB <= 5) {
            // Medium files (1-5MB): Moderate processing
            progressSpeed = 200; // 200ms intervals
            incrementSize = 6; // 6% per step
        } else if (fileSizeMB <= 20) {
            // Large files (5-20MB): Slower processing
            progressSpeed = 400; // 400ms intervals
            incrementSize = 4; // 4% per step
        } else if (fileSizeMB <= 50) {
            // Very large files (20-50MB): Much slower
            progressSpeed = 600; // 600ms intervals
            incrementSize = 3; // 3% per step
        } else {
            // Huge files (>50MB): Very slow processing
            progressSpeed = 800; // 800ms intervals
            incrementSize = 2; // 2% per step
        }
        
        this.progressInterval = setInterval(() => {
            const currentProgress = parseInt(this.progressFill.style.width) || 0;
            if (currentProgress < 90) {
                const newProgress = Math.min(currentProgress + incrementSize, 90);
                this.updateProgress(newProgress, this.getProgressMessage(newProgress, fileSizeMB));
            }
        }, progressSpeed);
    }
    
    stopProgressSimulation() {
        if (this.progressInterval) {
            clearInterval(this.progressInterval);
            this.progressInterval = null;
        }
        // Complete the progress to 100%
        this.updateProgress(100, 'Complete!');
    }
    
    getProgressMessage(progress, fileSizeMB) {
        const fileSizeText = fileSizeMB > 1 ? ` (${fileSizeMB.toFixed(1)}MB)` : '';
        
        if (progress < 20) return `Uploading file${fileSizeText}...`;
        if (progress < 40) return `Processing audio${fileSizeText}...`;
        if (progress < 60) return `Transcribing with AI${fileSizeText}...`;
        if (progress < 80) return `Finalizing transcription${fileSizeText}...`;
        if (progress < 100) return `Almost done${fileSizeText}...`;
        return 'Complete!';
    }
}

// Initialize the video-to-text UI
const videoUI = new VideoToTextUI();

// Make it globally accessible for backend integration
window.videoUI = videoUI; 