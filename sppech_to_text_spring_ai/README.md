# Speech-to-Text Application

A Spring Boot application that provides a beautiful web interface for uploading MP4, MP3, and WAV files and converting them to text transcriptions using Spring AI's audio transcription capabilities.

## Features

- 🎬 **Video/Audio Upload**: Support for MP4, MP3, and WAV files
- 🎯 **Drag & Drop Interface**: Modern, responsive web UI with drag-and-drop functionality
- 🤖 **Spring AI Integration**: Uses actual Spring AI classes for audio transcription
- 📝 **Real-time Transcription**: Convert audio/video content to text using Spring AI
- 🎵 **Audio Generation**: Optional audio response generation
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 🔄 **Progress Tracking**: Real-time progress updates during processing

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- OpenAI API key

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd speech-to-text
```

### 2. Configure OpenAI API Key

Set your OpenAI API key as an environment variable:

**Option A: Use the setup scripts (Recommended)**

**Windows:**
```cmd
setup-env.bat
```

**Linux/macOS:**
```bash
./setup-env.sh
```

**Option B: Manual setup**

**Windows (PowerShell):**
```powershell
$env:OPENAI_API_KEY="your-openai-api-key-here"
```

**Windows (Command Prompt):**
```cmd
set OPENAI_API_KEY=your-openai-api-key-here
```

**Linux/macOS:**
```bash
export OPENAI_API_KEY="your-openai-api-key-here"
```

**Option C: Create a .env file**
Create a `.env` file in the project root:
```
OPENAI_API_KEY=your-openai-api-key-here
```

### 3. Build and Run the Application

```bash
# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

The application will start on `http://localhost:8080`

### 4. Access the Application

Open your web browser and navigate to:
```
http://localhost:8080
```

## API Endpoints

### POST `/api/video-to-text`
Process video/audio files and return transcription.

**Request:**
- Content-Type: `multipart/form-data`
- Parameter: `video` (file)

**Response:**
```json
{
  "success": true,
  "transcript": "Transcribed text content...",
  "filename": "original-filename.mp4"
}
```

### POST `/api/audio-to-text`
Process audio files and return both transcription and generated audio.

**Request:**
- Content-Type: `multipart/form-data`
- Parameter: `audio` (file)

**Response:**
```json
{
  "success": true,
  "transcript": "Transcribed text content...",
  "hasGeneratedAudio": true,
  "filename": "original-filename.mp3"
}
```

### GET `/api/health`
Health check endpoint.

**Response:**
```json
{
  "status": "UP",
  "service": "Speech-to-Text Service"
}
```

## Configuration

The application can be configured through `application.properties`:

```properties
# Server Configuration
server.port=8080

# Spring AI OpenAI Configuration
spring.ai.openai.api-key=${OPENAI_API_KEY}
spring.ai.model.audio.transcription=openai
spring.ai.openai.audio.transcription.options.model=whisper-1
spring.ai.openai.audio.transcription.options.response-format=text
spring.ai.openai.audio.transcription.options.temperature=0

# File Upload Configuration
spring.servlet.multipart.max-file-size=500MB
spring.servlet.multipart.max-request-size=500MB
```

## Project Structure

```
src/
├── main/
│   ├── java/
│   │   └── com/example/speechtotext/
│   │       ├── SpeechToTextApplication.java
│   │       ├── controller/
│   │       │   └── SpeechToTextController.java
│   │       └── service/
│   │           └── SpeechToTextService.java
│   └── resources/
│       ├── application.properties
│       └── templates/
│           └── index.html
└── test/
    └── java/
        └── com/example/speechtotext/
```

## Dependencies

- **Spring Boot 3.3.3**: Core framework
- **Spring AI 1.0.1**: AI framework integration with actual Spring AI classes
- **OpenAI API**: Configured for Spring AI audio transcription
- **Thymeleaf**: Template engine
- **Commons FileUpload**: File upload handling

## Spring AI Integration

This application demonstrates proper Spring AI integration using actual Spring AI classes:

### **Spring AI Classes Used:**
- `OpenAiAudioTranscriptionModel`: Core Spring AI model for audio transcription
- `OpenAiAudioTranscriptionOptions`: Configuration options for transcription
- `AudioTranscriptionPrompt`: Spring AI prompt for audio transcription
- `AudioTranscriptionResponse`: Spring AI response from transcription
- `TranscriptResponseFormat`: Enum for response format configuration

### **Spring AI Integration Pattern:**
```java
@Autowired
public SpeechToTextService(OpenAiAudioTranscriptionModel transcriptionModel) {
    this.transcriptionModel = transcriptionModel;
}

public String processVideoToText(MultipartFile file) throws IOException {
    // Convert to ByteArrayResource for Spring AI
    ByteArrayResource audioResource = new ByteArrayResource(file.getBytes());
    
    // Create Spring AI transcription options
    OpenAiAudioTranscriptionOptions options = OpenAiAudioTranscriptionOptions.builder()
        .responseFormat(TranscriptResponseFormat.TEXT)
        .temperature(0f)
        .build();
    
    // Create Spring AI transcription prompt
    AudioTranscriptionPrompt prompt = new AudioTranscriptionPrompt(audioResource, options);
    
    // Call Spring AI transcription model
    AudioTranscriptionResponse response = transcriptionModel.call(prompt);
    
    return response.getResult().getOutput();
}
```

## Usage

1. **Upload File**: Drag and drop or click to select a video/audio file
2. **Process**: Click "Convert to Text" button
3. **View Results**: The transcribed text will appear in the transcript area
4. **Copy Text**: Use the "Copy Text" button to copy the transcription
5. **Clear/Remove**: Use the control buttons to clear text or remove files

**Note**: This application uses actual Spring AI classes for audio transcription, demonstrating proper Spring AI integration patterns and real audio transcription functionality.

## Supported File Types

- **Video**: MP4 files
- **Audio**: MP3, WAV, M4A files
- **Maximum Size**: 500MB per file

## Error Handling

The application includes comprehensive error handling for:
- Invalid file types
- File size limits
- Network errors
- API errors
- Processing failures

## Development

### Running Tests
```bash
mvn test
```

### Building JAR
```bash
mvn clean package
```

### Running JAR
```bash
java -jar target/speech-to-text-1.0.0.jar
```

## Troubleshooting

### Common Issues

1. **API Key Not Set**: Ensure `OPENAI_API_KEY` environment variable is set
2. **File Upload Fails**: Check file size (max 500MB) and supported formats
3. **Processing Errors**: Verify OpenAI API key is valid and has sufficient credits
4. **Port Already in Use**: Change `server.port` in `application.properties`

### Logs

Enable debug logging by adding to `application.properties`:
```properties
logging.level.org.springframework.ai=DEBUG
logging.level.com.example.speechtotext=DEBUG
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Acknowledgments

- [Spring AI](https://spring.io/projects/spring-ai) for AI integration
- [OpenAI](https://openai.com/) for the Whisper API
- [Spring Boot](https://spring.io/projects/spring-boot) for the framework

## References

- [Spring AI Audio Modality Blog Post](https://spring.io/blog/2024/12/05/spring-ai-audio-modality)
- [Spring AI Documentation](https://docs.spring.io/spring-ai/reference/)
- [Spring AI Audio Transcriptions](https://docs.spring.io/spring-ai/reference/api/audio/transcriptions/openai-transcriptions.html)
- [OpenAI API Documentation](https://platform.openai.com/docs)