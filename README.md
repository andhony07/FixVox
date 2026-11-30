# FixVox — Voice-Powered Local Repair Knowledge Network

> **Tagline:** Every Fix Has a Voice.  
> **Repository:** `E:\Desktop\Projects\FixVox`  
> **Round:** Round 2 Complete MVP Implementation

FixVox is an offline-capable, voice-powered repair knowledge network built for appliance technicians and households. It allows users to describe appliance breakdowns aloud in English or Tamil, deterministically extracts symptoms, isolates root causes, and speaks step-by-step repair guidance aloud.

---

## Key Features

1. **Voice Assistant (en-IN & ta-IN):**
   - Hands-free voice queries using native browser Web Speech API.
   - Dual-language support: Indian English (`en-IN`) and Tamil (`ta-IN`) with Tanglish colloquial recognition.
   - Live audio waveform visualizer and multi-state feedback (`idle`, `listening`, `processing`, `success`, `error`).
   - Browser `SpeechSynthesis` spoken diagnostic response.
   - Robust fallback to editable text input if microphone access is denied or unsupported.

2. **Deterministic Diagnostic NLP Engine:**
   - Zero paid external AI API keys required (no OpenAI, Gemini, or paid cloud APIs).
   - Instant token and phrase extraction for appliance categories, symptoms, and keywords.
   - Transparent scoring with explicit reasons explaining why each repair was matched.

3. **Structured SQLite Knowledge Database:**
   - 14 rich preloaded sample repair procedures covering Washing Machines, Refrigerators, Air Conditioners, Microwave Ovens, Water Purifiers, and Electric Fans.
   - Clear attribution: preloaded records are labeled as demonstration data (`record_source: 'sample'`).

4. **Technician Contribution Workflow:**
   - 6-step guided wizard allowing technicians to document field fixes.
   - Voice dictation for problem descriptions.
   - Mandatory safety warning and step validation.
   - Explicit confirmation before publishing to SQLite.
   - Contributed records are tagged as `record_source: 'technician'` and displayed in "My Contributions".

5. **Explore Repairs & Audio Accessibility:**
   - Search by keyword and filter by appliance category and record source.
   - In-depth modal with problem description, symptoms, diagnosis, numbered steps, tools, and pro-tips.
   - "Listen" buttons on both cards and detail modals to hear instructions read aloud.

6. **Search History Audit Log:**
   - Every spoken and typed query is permanently saved to SQLite with language, detected category, and match count.
   - One-click repeat search capability.

7. **Safety Protocol First:**
   - Prominent warnings against opening live electrical equipment (230V mains isolation).
   - Lethal charge warnings for microwave high-voltage capacitors (4,000V).
   - Pressurized refrigerant warnings for air conditioners and refrigerators.

---

## Technology Stack

### Frontend
- **Framework:** React 18 with TypeScript
- **Bundler:** Vite 6
- **Icons:** Lucide React (`lucide-react`)
- **Styling:** Custom responsive CSS following `design-taste-frontend` technical SaaS aesthetic (Navy background `#080D18`, Surface `#111B2B`, Accents `#00D4FF` / `#3688FF`)
- **Audio APIs:** Web Speech API (`webkitSpeechRecognition` / `SpeechRecognition`) + Web `SpeechSynthesis`

### Backend
- **Framework:** FastAPI (Python 3.12)
- **ASGI Server:** Uvicorn
- **Validation:** Pydantic v2
- **Database:** SQLite 3 with parameterized queries and indexes
- **Testing:** Pytest (15 automated tests)

### Infrastructure & Deployment
- **Containerization:** Docker & Docker Compose
- **Reverse Proxy:** Nginx (Alpine)
- **Persistence:** Docker named volume `fixvox_sqlite_data` mapped to `/app/data`
- **Exposed Port:** `3000:80` (proxying `/api/` to FastAPI on port 8000)

---

## Screenshots

<!-- Screenshot Placeholders -->
| Home Dashboard | Voice Assistant |
|---|---|
| ![FixVox Home Dashboard](docs/screenshots/home.png) | ![FixVox Voice Assistant](docs/screenshots/voice.png) |

| Explore Repairs | Technician Contribution |
|---|---|
| ![FixVox Explore Repairs](docs/screenshots/explore.png) | ![FixVox Contribute Repair](docs/screenshots/contribute.png) |

---

## Quick Start (Docker Compose — Recommended)

The application starts out-of-the-box with one command. No `.env` file or external API key is required:

```bash
docker compose up --build
```

Once running:
- Open your browser to: **`http://localhost:3000`**
- FastAPI Backend API Docs: **`http://localhost:3000/api/docs`** (or direct `http://localhost:8000/docs`)
- Health Check: **`http://localhost:3000/api/health`**

To stop the containers:
```bash
docker compose down
```

---

## Local Development (Without Docker)

### 1. Backend Setup (FastAPI)

```bash
cd backend

# Create virtual environment (optional)
python -m venv venv
venv\Scripts\activate      # Windows
source venv/bin/activate   # Linux/macOS

# Install dependencies
pip install -r requirements.txt

# Run automated tests
python -m pytest tests -v

# Start FastAPI server on port 8000
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

### 2. Frontend Setup (React + Vite)

```bash
cd frontend

# Install dependencies
npm install

# Build verification
npm run build

# Start Vite dev server on port 3000
npm run dev
```

Visit `http://localhost:3000` in your browser.

---

## Backend API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Service and SQLite database readiness health check |
| `GET` | `/api/stats` | System statistics (total repairs, sample vs user counts, categories) |
| `GET` | `/api/repairs` | List repairs with optional `category`, `source`, and `search` query parameters |
| `GET` | `/api/repairs/{id}` | Detailed single repair record |
| `GET` | `/api/repairs/search` | Deterministic NLP search with symptom ranking, match reasons, and TTS response |
| `POST` | `/api/repairs` | Create confirmed technician repair record (`record_source: 'technician'`) |
| `GET` | `/api/contributions` | List peer technician contributions only |
| `GET` | `/api/history` | List recent search queries |
| `POST` | `/api/history` | Log a search query |

---

## Voice Compatibility & Language Support

### Browser Compatibility
- **Google Chrome / Microsoft Edge / Brave:** Full native support for speech recognition and speech synthesis.
- **Firefox / Safari:** Text-to-speech (SpeechSynthesis) is supported; speech recognition gracefully falls back to keyboard text input with clear UI indicators.
- **Mobile Browsers (Chrome for Android):** Full support for voice input and spoken output.

### Language Capabilities
- **English (`en-IN`):** Optimized for Indian English appliance terminology (e.g. "motor humming", "inlet valve", "tripping MCB").
- **Tamil (`ta-IN`):** Maps formal Tamil and conversational phrases (e.g. *"குளிர்சாதனப் பெட்டி"*, *"துவைக்கும் இயந்திரம்"*, *"தண்ணீர் வடியவில்லை"*).
- **Tanglish:** Recognizes mixed Tamil-English phrasing (e.g. *"washing machine thanni pogala"*, *"fridge cooling aagala"*).

---

## Security & Safety Considerations

1. **Electrical Disconnection Warning:** All repair records emphasize disconnecting 230V mains power before touching internal components.
2. **High-Voltage Capacitor Alert:** Specific warnings for microwave ovens, noting that high-voltage capacitors retain lethal 4,000V charge even after being unplugged.
3. **Refrigerant Handling:** Notes that hermetic cooling loops and refrigerants require certified HVAC equipment.
4. **SQL Injection Defense:** All SQLite database interactions use parameterized queries (`?`).
5. **Pydantic Validation:** Strict payload validation rejects empty or malformed submissions.

---

## Known Limitations

- **Unauthenticated Prototype:** Built for hackathon demonstration. All users share the persistent SQLite storage without multi-tenant authentication or login isolation.
- **Client-Side Speech API:** Speech recognition accuracy depends on browser speech API availability and microphone quality.
- **Informational Guidance:** Community repair records are for technical guidance and educational purposes; hazardous repairs should only be performed by certified technicians.
