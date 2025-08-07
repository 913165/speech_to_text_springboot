# Spring AI Integration Guide

This document explains how this project demonstrates Spring AI integration for speech-to-text functionality.

## 🎯 **Project Purpose**

This application serves as a **demonstration** of how to integrate Spring AI into a Spring Boot application for speech-to-text functionality. It shows the setup, configuration, and structure needed to work with Spring AI, while providing **real audio transcription** using actual Spring AI classes.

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
    
    private final OpenAiAudioTranscriptionModel transcriptionModel;

    @Autowired
    public SpeechToTextService(OpenAiAudioTranscriptionModel transcriptionModel) {
        this.transcriptionModel = transcriptionModel;
    }

    public String processVideoToText(MultipartFile file) throws IOException {
        // Convert MultipartFile to ByteArrayResource for Spring AI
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
   - Dependency injection using `@Autowired`
   - Spring AI auto-configuration

4. **Spring AI Auto-configuration**
   - Spring Boot auto-configuration
   - Conditional bean creation
   - Property-based configuration

5. **Real Audio Transcription with Spring AI Classes**
   - `OpenAiAudioTranscriptionModel` injection
   - `OpenAiAudioTranscriptionOptions` configuration
   - `AudioTranscriptionPrompt` and `AudioTranscriptionResponse` usage
   - Actual Spring AI audio transcription API calls

### 🔮 **Spring AI Classes Used**

1. **`OpenAiAudioTranscriptionModel`**: Core Spring AI model for audio transcription
2. **`OpenAiAudioTranscriptionOptions`**: Configuration options for transcription
3. **`AudioTranscriptionPrompt`**: Spring AI prompt for audio transcription
4. **`AudioTranscriptionResponse`**: Spring AI response from transcription
5. **`TranscriptResponseFormat`**: Enum for response format configuration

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
- Dependency injection with `@Autowired`
- Configuration injection

### 4. **Auto-configuration**
- Spring Boot auto-configuration
- Conditional bean creation
- Property-based configuration

### 5. **Spring AI Audio Classes**
- Direct usage of Spring AI audio transcription classes
- Proper Spring AI patterns and conventions
- Real Spring AI API integration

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
6. **Spring AI Classes**: How to use actual Spring AI classes for audio transcription

## 🔗 **References**

- [Spring AI Documentation](https://docs.spring.io/spring-ai/reference/)
- [Spring AI Audio Transcriptions](https://docs.spring.io/spring-ai/reference/api/audio/transcriptions/openai-transcriptions.html)
- [Spring AI Getting Started](https://docs.spring.io/spring-ai/reference/getting-started.html)

## 🎯 **Implementation Details**

### **Spring AI Classes Used:**

1. **`OpenAiAudioTranscriptionModel`**: Injected via Spring AI auto-configuration
2. **`OpenAiAudioTranscriptionOptions`**: Builder pattern for configuration
3. **`AudioTranscriptionPrompt`**: Spring AI prompt wrapper
4. **`AudioTranscriptionResponse`**: Spring AI response wrapper
5. **`TranscriptResponseFormat.TEXT`**: Enum for text response format

### **Spring AI Integration Pattern:**

```java
// 1. Inject Spring AI model via auto-configuration
@Autowired
public SpeechToTextService(OpenAiAudioTranscriptionModel transcriptionModel)

// 2. Create Spring AI options
OpenAiAudioTranscriptionOptions options = OpenAiAudioTranscriptionOptions.builder()
    .responseFormat(TranscriptResponseFormat.TEXT)
    .temperature(0f)
    .build();

// 3. Create Spring AI prompt
AudioTranscriptionPrompt prompt = new AudioTranscriptionPrompt(audioResource, options);

// 4. Call Spring AI model
AudioTranscriptionResponse response = transcriptionModel.call(prompt);

// 5. Extract result
return response.getResult().getOutput();
```

## 📝 **Notes**

- This implementation uses **actual Spring AI classes** for audio transcription
- Spring AI auto-configuration handles the model creation and injection
- The application demonstrates proper Spring AI integration patterns
- Real audio transcription is performed using Spring AI's audio transcription API 