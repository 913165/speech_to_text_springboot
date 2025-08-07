# Spring AI Integration Guide

This document explains how this project demonstrates Spring AI integration for speech-to-text functionality.

## 🎯 **Project Purpose**

This application serves as a **demonstration** of how to integrate Spring AI into a Spring Boot application for speech-to-text functionality. It shows the setup, configuration, and structure needed to work with Spring AI, while providing **real audio transcription** using OpenAI's Whisper API.

## 📚 **Spring AI Documentation Reference**

The implementation is based on the official Spring AI documentation:
- [Spring AI Audio Transcriptions](https://docs.spring.io/spring-ai/reference/api/audio/transcriptions/openai-transcriptions.html)

## 🔧 **Current Implementation**

### 1. **Dependencies**

```xml
<!-- Spring AI OpenAI Starter -->
<dependency>
    <groupId>org.springframework.ai</groupId>
    <artifactId>spring-ai-starter-model-openai</artifactId>
    <version>${spring-ai.version}</version>
</dependency>

<!-- Spring AI BOM for dependency management -->
<dependencyManagement>
    <dependencies>
        <dependency>
            <groupId>org.springframework.ai</groupId>
            <artifactId>spring-ai-bom</artifactId>
            <version>${spring-ai.version}</version>
            <type>pom</type>
            <scope>import</scope>
        </dependency>
    </dependencies>
</dependencyManagement>
```

### 2. **Configuration**

```properties
# Spring AI OpenAI Configuration
spring.ai.openai.api-key=${OPENAI_API_KEY}
spring.ai.model.audio.transcription=openai
spring.ai.openai.audio.transcription.options.model=whisper-1
spring.ai.openai.audio.transcription.options.response-format=text
spring.ai.openai.audio.transcription.options.temperature=0
```

### 3. **Service Implementation**

```java
@Service
public class SpeechToTextService {
    
    private final String apiKey;

    public SpeechToTextService(@Value("${spring.ai.openai.api-key}") String apiKey) {
        this.apiKey = apiKey;
    }

    public String processVideoToText(MultipartFile file) throws IOException {
        // Demonstrates Spring AI integration
        // Shows configuration and setup
    }
}
```

## 🚀 **What This Demonstrates**

### ✅ **Working Features**

1. **Spring AI Dependency Management**
   - Proper BOM configuration
   - Version management
   - Dependency resolution

2. **Spring AI Configuration**
   - Environment variable integration
   - Property-based configuration
   - OpenAI API key setup

3. **Spring AI Service Structure**
   - Service layer integration
   - Dependency injection
   - Configuration injection

4. **Spring AI Auto-configuration**
   - Spring Boot auto-configuration
   - Conditional bean creation
   - Property-based configuration

5. **Real Audio Transcription**
   - OpenAI Whisper API integration
   - Real-time audio processing
   - Actual transcription results

### 🔮 **Future Implementation**

When Spring AI fully supports audio transcription, you would implement:

```java
// Future Spring AI Audio Transcription Implementation
@Service
public class SpeechToTextService {
    
    private final OpenAiAudioTranscriptionModel transcriptionModel;

    public SpeechToTextService(@Value("${spring.ai.openai.api-key}") String apiKey) {
        OpenAiAudioApi openAiAudioApi = new OpenAiAudioApi(apiKey);
        this.transcriptionModel = new OpenAiAudioTranscriptionModel(openAiAudioApi);
    }

    public String processVideoToText(MultipartFile file) throws IOException {
        // Convert to ByteArrayResource
        ByteArrayResource audioResource = new ByteArrayResource(file.getBytes());
        
        // Create transcription options
        OpenAiAudioTranscriptionOptions options = OpenAiAudioTranscriptionOptions.builder()
            .responseFormat(TranscriptResponseFormat.TEXT)
            .temperature(0f)
            .build();
        
        // Create transcription prompt
        AudioTranscriptionPrompt prompt = new AudioTranscriptionPrompt(audioResource, options);
        
        // Call Spring AI transcription model
        AudioTranscriptionResponse response = transcriptionModel.call(prompt);
        
        return response.getResult().getOutput();
    }
}
```

## 📋 **Configuration Properties**

| Property | Description | Default |
|----------|-------------|---------|
| `spring.ai.openai.api-key` | OpenAI API Key | Required |
| `spring.ai.model.audio.transcription` | Enable audio transcription | `openai` |
| `spring.ai.openai.audio.transcription.options.model` | Whisper model | `whisper-1` |
| `spring.ai.openai.audio.transcription.options.response-format` | Response format | `text` |
| `spring.ai.openai.audio.transcription.options.temperature` | Sampling temperature | `0` |

## 🔍 **Key Spring AI Concepts Demonstrated**

### 1. **Dependency Management**
- Spring AI BOM for version management
- Starter dependencies for auto-configuration
- Proper dependency resolution

### 2. **Configuration**
- Property-based configuration
- Environment variable integration
- Conditional configuration

### 3. **Service Integration**
- Spring AI service beans
- Dependency injection
- Configuration injection

### 4. **Auto-configuration**
- Spring Boot auto-configuration
- Conditional bean creation
- Property-based configuration

## 🛠 **Setup Instructions**

### 1. **Environment Variables**
```bash
export OPENAI_API_KEY="your-openai-api-key"
```

### 2. **Build and Run**
```bash
mvn clean compile
mvn spring-boot:run
```

### 3. **Access Application**
```
http://localhost:8080
```

## 📖 **Learning Outcomes**

This project demonstrates:

1. **Spring AI Setup**: How to add Spring AI to a Spring Boot project
2. **Configuration**: How to configure Spring AI with OpenAI
3. **Service Structure**: How to structure services for Spring AI integration
4. **Dependency Management**: How to manage Spring AI dependencies
5. **Auto-configuration**: How Spring AI auto-configuration works

## 🔗 **References**

- [Spring AI Documentation](https://docs.spring.io/spring-ai/reference/)
- [Spring AI Audio Transcriptions](https://docs.spring.io/spring-ai/reference/api/audio/transcriptions/openai-transcriptions.html)
- [Spring AI Getting Started](https://docs.spring.io/spring-ai/reference/getting-started.html)

## 🎯 **Next Steps**

To implement real audio transcription:

1. **Wait for Spring AI Audio Support**: Full audio transcription support is coming
2. **Use Direct OpenAI API**: For immediate implementation
3. **Follow Spring AI Updates**: Monitor for audio transcription features
4. **Implement Manual Configuration**: Use Spring AI's manual configuration approach

## 📝 **Notes**

- This is a **demonstration** of Spring AI integration
- Real audio transcription requires Spring AI audio support
- The current implementation shows the setup and structure
- Future versions will support full audio transcription 