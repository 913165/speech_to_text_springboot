Here is the **correctly formatted** version of your `README.md` file for the **Speech-to-Text Application**, with consistent markdown styling, clear headings, proper code formatting, and improved readability:

---

# 🎙️ Speech-to-Text Application

A Spring Boot application that provides a beautiful web interface for uploading **MP4, MP3, and WAV** files and converting them to text using **OpenAI Whisper API**.

---

## 🚀 Features

* 🎬 **Video/Audio Upload**: Supports MP4, MP3, and WAV
* 🎯 **Drag & Drop Interface**: Responsive web UI with drag-and-drop
* 🤖 **OpenAI Integration**: Uses Whisper API for transcription
* 📝 **Real-time Transcription**: Converts audio/video to text
* 🎵 **Audio Generation**: Optional text-to-speech (TTS)
* 📱 **Responsive Design**: Desktop and mobile friendly
* 🔄 **Progress Tracking**: Live progress updates

---

## 🧰 Prerequisites

* Java 17 or higher
* Maven 3.6+
* OpenAI API key

---

## ⚙️ Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd speech-to-text
```

### 2. Configure OpenAI API Key

#### Option A: Use Setup Scripts (Recommended)

**Windows:**

```cmd
setup-env.bat
```

**Linux/macOS:**

```bash
./setup-env.sh
```

#### Option B: Manual Setup

**Windows (PowerShell):**

```powershell
$env:OPENAI_API_KEY="your-openai-api-key-here"
```

**Windows (CMD):**

```cmd
set OPENAI_API_KEY=your-openai-api-key-here
```

**Linux/macOS:**

```bash
export OPENAI_API_KEY="your-openai-api-key-here"
```

#### Option C: Use `.env` File

Create a `.env` file in the project root:

```env
OPENAI_API_KEY=your-openai-api-key-here
```

---

### 3. Build and Run the Application

```bash
mvn clean install
mvn spring-boot:run
```

The application will be available at:
👉 `http://localhost:8080`

---

## 🌐 Access the Web UI

Open your browser and go to:

```
http://localhost:8080
```

---

## 📡 API Endpoints

### 🔹 POST `/api/video-to-text`

Convert a video file to text.

**Request:**

* `multipart/form-data` with file parameter: `video`

**Response:**

```json
{
  "success": true,
  "transcript": "Transcribed text content...",
  "filename": "original-filename.mp4"
}
```

---

### 🔹 POST `/api/audio-to-text`

Convert audio file to text (and optionally generate audio response).

**Request:**

* `multipart/form-data` with file parameter: `audio`

**Response:**

```json
{
  "success": true,
  "transcript": "Transcribed text content...",
  "hasGeneratedAudio": true,
  "filename": "original-filename.mp3"
}
```

---

### 🔹 GET `/api/health`

Health check endpoint.

**Response:**

```json
{
  "status": "UP",
  "service": "Speech-to-Text Service"
}
```

---

## ⚙️ Configuration

Edit the `application.properties`:

```properties
# Server Configuration
server.port=8080

# OpenAI Configuration
spring.ai.openai.api-key=${OPENAI_API_KEY}

# File Upload Limits
spring.servlet.multipart.max-file-size=500MB
spring.servlet.multipart.max-request-size=500MB
```

---

## 📁 Project Structure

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

---

## 📦 Dependencies

* **Spring Boot 3.3.3** – Core framework
* **Spring AI + OpenAI Client** – Whisper API support
* **Thymeleaf** – Web UI templating
* **Commons FileUpload** – File handling

---

## 🛠️ Usage

1. Upload a file (drag-and-drop or file picker)
2. Click **"Extract Audio & Convert to Text"**
3. View transcription results
4. Use "Copy Text" or "Clear" as needed

---

## 🎧 Supported File Types

* Video: `.mp4`
* Audio: `.mp3`, `.wav`, `.m4a`
* Max Size: **500MB**

---

## ⚠️ Error Handling

Includes robust handling for:

* ❌ Unsupported file types
* 📏 File size over 500MB
* 🌐 API/network failures
* 🔐 Missing/invalid API key

---

## 🧪 Development

### Run Tests

```bash
mvn test
```

### Build JAR

```bash
mvn clean package
```

### Run JAR

```bash
java -jar target/speech-to-text-1.0.0.jar
```

---

## 🛠️ Troubleshooting

### Common Issues

| Problem             | Solution                                         |
| ------------------- | ------------------------------------------------ |
| API key not set     | Set `OPENAI_API_KEY` in env or `.env`            |
| Upload fails        | Ensure size < 500MB and format is supported      |
| Whisper API error   | Check API key and OpenAI credit usage            |
| Port already in use | Change `server.port` in `application.properties` |

### Enable Debug Logging

```properties
logging.level.org.springframework.ai=DEBUG
logging.level.com.example.speechtotext=DEBUG
```

---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch
3. Make your changes + tests
4. Submit a PR 🎉

---

## 🪪 License

MIT License

---

## 🙏 Acknowledgments

* [Spring AI](https://spring.io/projects/spring-ai)
* [OpenAI](https://openai.com/)
* [Spring Boot](https://spring.io/projects/spring-boot)

---

## 📚 References

* 📄 [Spring AI Audio Modality Blog Post](https://spring.io/blog/2024/12/05/spring-ai-audio-modality)
* 📘 [Spring AI Docs](https://docs.spring.io/spring-ai/reference/)
* 📘 [OpenAI Whisper API Docs](https://platform.openai.com/docs)

---

Let me know if you want this saved as a `README.md` file.
