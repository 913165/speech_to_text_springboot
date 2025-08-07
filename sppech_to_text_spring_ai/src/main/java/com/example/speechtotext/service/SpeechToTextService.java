package com.example.speechtotext.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.ai.openai.OpenAiAudioTranscriptionModel;
import org.springframework.ai.openai.OpenAiAudioTranscriptionOptions;
import org.springframework.ai.openai.api.OpenAiAudioApi.TranscriptResponseFormat;
import org.springframework.ai.audio.transcription.AudioTranscriptionPrompt;
import org.springframework.ai.audio.transcription.AudioTranscriptionResponse;

import java.io.IOException;

@Service
public class SpeechToTextService {

    private final OpenAiAudioTranscriptionModel transcriptionModel;

    @Autowired
    public SpeechToTextService(OpenAiAudioTranscriptionModel transcriptionModel) {
        this.transcriptionModel = transcriptionModel;
    }

    /**
     * Process video/audio file and extract transcription using Spring AI
     * Returns the actual transcribed text from the audio/video content
     */
    public String processVideoToText(MultipartFile file) throws IOException {
        try {
            // Convert MultipartFile to ByteArrayResource for Spring AI
            ByteArrayResource audioResource = new ByteArrayResource(file.getBytes()) {
                @Override
                public String getFilename() {
                    return file.getOriginalFilename();
                }
            };
            
            // Create Spring AI transcription options
            OpenAiAudioTranscriptionOptions options = OpenAiAudioTranscriptionOptions.builder()
                .responseFormat(TranscriptResponseFormat.TEXT)
                .temperature(0f)
                .build();
            
            // Create Spring AI transcription prompt
            AudioTranscriptionPrompt prompt = new AudioTranscriptionPrompt(audioResource, options);
            
            // Call Spring AI transcription model
            AudioTranscriptionResponse response = transcriptionModel.call(prompt);
            
            // Return only the transcription result for clean UI display
            return response.getResult().getOutput();
            
        } catch (Exception e) {
            return "Error processing file: " + e.getMessage();
        }
    }

    /**
     * Process audio file and generate both text and audio response using Spring AI
     */
    public AudioTranscriptionResult processAudioWithResponse(MultipartFile file) throws IOException {
        // Use Spring AI transcription
        String transcript = processVideoToText(file);
        
        // In a real implementation, you would also generate audio response using Spring AI TTS
        // For now, we'll return null for generated audio
        return new AudioTranscriptionResult(transcript, null);
    }

    /**
     * Determine MIME type based on file extension
     */
    private String determineMimeType(String filename) {
        if (filename == null) {
            return "audio/mp3";
        }
        
        String lowerFilename = filename.toLowerCase();
        if (lowerFilename.endsWith(".mp3")) {
            return "audio/mp3";
        } else if (lowerFilename.endsWith(".wav")) {
            return "audio/wav";
        } else if (lowerFilename.endsWith(".mp4")) {
            return "video/mp4";
        } else if (lowerFilename.endsWith(".m4a")) {
            return "audio/mp4";
        } else {
            return "audio/mp3"; // Default
        }
    }

    /**
     * Result class for audio transcription with optional generated audio
     */
    public static class AudioTranscriptionResult {
        private final String transcript;
        private final byte[] generatedAudio;

        public AudioTranscriptionResult(String transcript, byte[] generatedAudio) {
            this.transcript = transcript;
            this.generatedAudio = generatedAudio;
        }

        public String getTranscript() {
            return transcript;
        }

        public byte[] getGeneratedAudio() {
            return generatedAudio;
        }

        public boolean hasGeneratedAudio() {
            return generatedAudio != null;
        }
    }
} 