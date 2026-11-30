# FixVox — Voice-Powered Local Repair Knowledge Network

**Every Fix Has a Voice.**

[![Python](https://img.shields.io/badge/Python-3.12-blue?logo=python)](https://www.python.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](#license)

**FixVox** is a voice-first repair knowledge network designed for independent appliance technicians, repair shops, apprentices, and households.

It bridges the gap between practical repair experience and accessible technical knowledge. Users can describe appliance problems using English or Tamil, search a structured repair knowledge database, understand possible causes, and listen to repair guidance.

Technicians can also contribute documented repair procedures, helping build a shared knowledge base of practical repair experience.

> **Core idea:** Make repair knowledge easier to discover, understand, document, and share — using voice as a natural interface.

---

## Table of Contents

- [The Problem](#the-problem)
- [Our Solution](#our-solution)
- [Key Features](#key-features)
- [How It Works](#how-it-works)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Getting Started](#getting-started)
- [API Reference](#api-reference)
- [Voice and Language Support](#voice-and-language-support)
- [Security and Safety](#security-and-safety)
- [Known Limitations](#known-limitations)
- [Project Structure](#project-structure)
- [Future Scope](#future-scope)
- [License](#license)

---

## The Problem

Independent appliance technicians and small repair businesses frequently depend on personal experience, informal communication, and fragmented sources of repair information.

This creates several challenges:

- **Knowledge loss:** Experienced technicians often carry valuable repair knowledge that is never systematically documented.
- **Difficult discovery:** Finding a relevant solution can require searching through multiple sources or contacting other technicians.
- **Language barriers:** Technical resources are not always accessible in the languages technicians and households use every day.
- **Inconsistent documentation:** Repair procedures, symptoms, tools, and safety precautions are rarely recorded in a consistent format.
- **Limited accessibility:** Reading lengthy technical instructions while diagnosing an appliance can be inconvenient.

## Our Solution

FixVox combines voice interaction, deterministic symptom matching, and structured community repair knowledge into one application.

Users can:

1. Describe an appliance problem through voice or text.
2. Search for relevant repair records using extracted appliance and symptom keywords.
3. Review possible causes and matching explanations.
4. Listen to repair instructions using text-to-speech.
5. Explore documented procedures contributed by technicians.
6. Record and publish their own repair knowledge after explicit confirmation.

FixVox is designed to run locally through Docker Compose without requiring paid external AI API keys.

**Important technical distinction:** The current diagnostic engine uses deterministic keyword and phrase matching with transparent scoring. It does not use a hosted LLM or claim AI-generated diagnoses.

---

## Key Features

### 1. Voice Assistant

- Voice queries using the browser's native Web Speech API.
- English (India) and Tamil (`en-IN` and `ta-IN`) language modes.
- Support for common conversational and mixed Tamil-English repair phrases, subject to browser recognition.
- Live voice interaction states: idle, listening, processing, success, and error.
- Audio waveform visualization.
- Spoken diagnostic responses using browser SpeechSynthesis.
- Editable text input as a fallback when microphone access or speech recognition is unavailable.

### 2. Deterministic Diagnostic Engine

- No paid external AI API keys required.
- Extracts appliance categories, symptoms, and relevant keywords.
- Matches user queries against structured repair records.
- Uses transparent scoring to rank relevant results.
- Provides match explanations to help users understand why a repair record was returned.
- Predictable local processing without relying on probabilistic LLM-generated repair instructions.

### 3. Structured Repair Knowledge Database

- SQLite-based repair knowledge storage.
- Preloaded demonstration records covering:
  - Washing machines
  - Refrigerators
  - Air conditioners
  - Microwave ovens
  - Water purifiers
  - Electric fans
- Structured descriptions, symptoms, diagnoses, tools, repair steps, and safety notes.
- Clear distinction between demonstration records (`record_source: sample`) and technician contributions (`record_source: technician`).

### 4. Technician Contribution Workflow

A guided six-step workflow for documenting practical repair experience.

- Structured appliance and issue information.
- Voice dictation for problem descriptions.
- Diagnosis and repair-step documentation.
- Tool and safety information.
- Step validation and mandatory safety warnings.
- Explicit confirmation before publishing a repair record.
- Contribution tracking through the My Contributions section.

### 5. Explore Repairs and Audio Accessibility

- Search repair records using keywords.
- Filter by appliance category and record source.
- View detailed repair information.
- Access symptoms, diagnosis, numbered repair steps, tools, and pro tips.
- Listen to repair instructions using text-to-speech.

### 6. Search History

- Records spoken and typed diagnostic queries.
- Stores query language, detected category, and match count.
- Persists search history in SQLite.
- Allows users to repeat previous searches.

### 7. Safety-First Guidance

- Electrical isolation warnings for mains-powered appliances.
- High-voltage capacitor warnings for microwave ovens.
- Refrigerant handling warnings for cooling systems.
- Clear reminders that hazardous repairs require appropriate training and certified professionals.

---

## How It Works

```mermaid
flowchart TD
    A["User describes appliance problem"] --> B{"Input method"}
    B --> C["Voice input"]
    B --> D["Text input"]
    C --> E["Browser Speech Recognition"]
    E --> F["Recognized transcript"]
    D --> F
    F --> G["FastAPI Backend"]
    G --> H["Symptom and Keyword Extraction"]
    H --> I["Deterministic Matching Engine"]
    I --> J["SQLite Repair Knowledge Database"]
    J --> K["Ranked Repair Results"]
    K --> L["Match Reasons and Repair Guidance"]
    L --> M["Browser Text-to-Speech"]
    L --> N["Search History"]
```

### Diagnostic Workflow

1. A user describes an appliance problem.
2. Voice input is converted into text by the browser when supported.
3. The backend processes the query and extracts relevant terms.
4. The diagnostic engine compares extracted terms against stored repair records.
5. Matching records are scored and ranked.
6. The application displays relevant repair guidance and matching reasons.
7. Users can listen to the response or inspect the detailed repair procedure.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend framework | React 18 |
| Programming language | TypeScript |
| Build tool | Vite 6 |
| Icons | Lucide React |
| Styling | Tailwind CSS v4 and custom CSS |
| Backend framework | FastAPI |
| Backend language | Python 3.12 |
| ASGI server | Uvicorn |
| Validation | Pydantic v2 |
| Database | SQLite 3 |
| Testing | Pytest |
| Speech recognition | Browser Web Speech API |
| Text-to-speech | Browser SpeechSynthesis |
| Containerization | Docker and Docker Compose |
| Reverse proxy | Nginx Alpine |

### Infrastructure

- Docker Compose orchestrates the frontend and backend.
- Nginx serves the frontend and proxies API requests.
- FastAPI runs internally on port `8000`.
- The application is exposed on port `3000`.
- A Docker named volume persists SQLite data at `/app/data`.

---

## System Architecture

```text
                   USER
                    |
                    v
          React + TypeScript UI
                    |
             Voice / Text Input
                    |
                    v
              Nginx Proxy
             Port 3000:80
                    |
             /api/* requests
                    |
                    v
             FastAPI Backend
               Port 8000
                    |
          Diagnostic Matching Engine
                    |
                    v
               SQLite DB
                    |
          Persistent Docker Volume
```

**Architecture principles:**

- Simple containerized deployment.
- Local database persistence.
- Separation between frontend and backend.
- Deterministic diagnostic matching.
- No mandatory paid external AI services.
- Explicit user confirmation for technician contributions.

---

## Getting Started

### Prerequisites

Install the following:

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) or Docker Engine with the Compose plugin.
- Git.
- A modern browser such as Chrome or Microsoft Edge.

### Option 1: Docker Compose (Recommended)

Clone the repository:

```bash
git clone https://github.com/andhony07/FixVox.git
cd FixVox
```

Start the application:

```bash
docker compose up --build
```

Open:

| Service | URL |
|---|---|
| FixVox Application | http://localhost:3000 |
| Backend API | http://localhost:3000/api |
| API Documentation | http://localhost:3000/api/docs |
| Health Check | http://localhost:3000/api/health |

Stop the application:

```bash
docker compose down
```

To remove containers and the persistent database volume:

```bash
docker compose down -v
```

**Warning:** The `-v` option deletes the persisted SQLite data, including technician contributions and search history.

No `.env` file or paid external AI API key is required for the default demonstration setup.

### Option 2: Local Development

#### Backend

```bash
cd backend

python -m venv venv
```

Activate the environment:

**Windows PowerShell:**

```powershell
.\venv\Scripts\Activate.ps1
```

**Linux/macOS:**

```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run tests:

```bash
python -m pytest tests -v
```

Start the backend:

```bash
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

#### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run build
npm run dev
```

Use the development URL printed by Vite in the terminal.

> The Docker Compose deployment is the recommended evaluation path because it configures the frontend, backend, and API proxy together.

---

## API Reference

The backend exposes REST endpoints for health checks, repair discovery, diagnostic search, contributions, and history.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Service and database health |
| GET | `/api/stats` | Repair and category statistics |
| GET | `/api/repairs` | List repair records |
| GET | `/api/repairs/{id}` | Retrieve a repair record |
| GET | `/api/repairs/search` | Search and rank repair matches |
| POST | `/api/repairs` | Create a confirmed technician repair record |
| GET | `/api/contributions` | Retrieve technician contributions |
| GET | `/api/history` | Retrieve search history |
| POST | `/api/history` | Record a search query |

Interactive API documentation:

`http://localhost:3000/api/docs`

---

## Voice and Language Support

### Supported Languages

| Language | Recognition Locale | Usage |
|---|---|---|
| English (India) | `en-IN` | Indian English appliance terminology |
| Tamil (India) | `ta-IN` | Tamil appliance terminology and symptoms |

Examples of supported query patterns:

**English**
- "Washing machine is not draining water."
- "Fridge is running but not cooling."
- "The motor is making a humming sound."

**Tamil**
- "தண்ணீர் வடியவில்லை"
- "குளிர்சாதனப் பெட்டி குளிரவில்லை"

**Tanglish**
- "washing machine thanni pogala"
- "fridge cooling aagala"

### Browser Compatibility

- **Chrome, Edge, and Brave:** Voice recognition and speech synthesis availability depends on browser version, device, permissions, and speech-service availability.
- **Firefox and Safari:** Speech synthesis may be available, but speech recognition support is more limited.
- **Mobile browsers:** Microphone access and speech features depend on browser and operating-system support.

When speech recognition is unavailable, users can enter queries through the text interface.

**Note:** The diagnostic engine and local database can operate without a paid AI API. Browser speech recognition is a separate browser capability and may require an internet connection. Offline voice recognition is not guaranteed.

---

## Security and Safety

FixVox follows a safety-first approach for repair information.

### Application Security

- SQLite queries use parameterized statements.
- Pydantic validates incoming API payloads.
- Empty and malformed submissions are rejected.
- Technician contributions require explicit confirmation.
- Demonstration records and technician-submitted records are distinguishable.

### Physical Repair Safety

**Electrical appliances**

Disconnect mains power before working on internal components. Do not touch exposed live electrical parts.

**Microwave ovens**

Microwave high-voltage capacitors can retain dangerous electrical charge after unplugging. Only trained professionals with appropriate equipment should service these components.

**Refrigerators and air conditioners**

Refrigerant systems are pressurized and require appropriate equipment and qualified handling.

> FixVox provides informational repair guidance. It does not replace professional diagnosis, electrical safety procedures, or certified repair services.

---

## Known Limitations

FixVox is a hackathon MVP and has the following limitations:

1. **No user authentication:** The prototype does not provide individual login accounts or multi-tenant data isolation.
2. **Shared database:** Users of the same deployment share its SQLite database.
3. **Browser-dependent voice recognition:** Accuracy and availability depend on browser support, microphone quality, language services, and network conditions.
4. **Deterministic matching:** Diagnostic results depend on stored repair records and matching rules. The system does not currently use a trained diagnostic model or external LLM.
5. **Demonstration knowledge base:** Preloaded records are examples, not a verified professional repair manual.
6. **Language coverage:** Tamil and Tanglish matching covers supported phrases but does not guarantee understanding of every dialect or expression.
7. **No guaranteed offline speech recognition:** Local application and database availability should not be confused with offline browser speech services.

---

## Project Structure

```text
FixVox/
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   └── ...
│   ├── tests/
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── i18n/
│   │   ├── pages/
│   │   └── styles/
│   ├── index.html
│   └── package.json
│
├── docs/
│   └── screenshots/
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

## Future Scope

Potential improvements beyond the current MVP include:

- Technician authentication and verified professional profiles.
- Multi-tenant repair knowledge spaces.
- Community moderation and repair-record verification.
- Improved Tamil and regional-language speech processing.
- Offline speech recognition through a locally deployed speech engine.
- More advanced symptom classification and diagnostic ranking.
- Repair history analytics and technician reputation.
- Integration with verified appliance manuals and manufacturer documentation.

---

## License

This project is intended for hackathon demonstration and further development.

Choose and add an explicit open-source license before claiming that the repository is open-source. For example, an MIT license requires a `LICENSE` file in the repository.

---

## Project Information

**Project:** FixVox — Voice-Powered Local Repair Knowledge Network  
**Tagline:** Every Fix Has a Voice.  
**Repository:** https://github.com/andhony07/FixVox  
**Submission:** Scaler × Wispr Flow Hackathon — Round 2

**Built to make practical repair knowledge easier to find, share, and preserve.**