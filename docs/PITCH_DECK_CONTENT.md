# FixVox — Investor & Hackathon Pitch Deck Content

> **Tagline:** Every Fix Has a Voice.  
> **Product:** Voice-Powered Local Repair Knowledge Network  
> **Repository:** `E:\Desktop\Projects\FixVox`

---

## Slide 1: The Problem

### Hands-Busy Technicians & Fragmented Knowledge
- **The Workshop Reality:** Over 70% of appliance repair time in local workshops is spent diagnosing elusive symptoms (motor hum without drain, intermittent clicking relays, partial defrost failures).
- **Physical Friction:** Technicians' hands are occupied with multimeters, wrenches, and greasy components. Navigating complex PDF service manuals or cluttered forums on small smartphone screens is awkward, slow, and hazardous.
- **Language Barrier:** Official service manuals are almost exclusively written in technical English, while local technicians and apprentices primarily communicate in regional languages (Tamil, Hindi, Telugu, etc.).
- **Scattered Tribal Wisdom:** When an experienced technician discovers a reliable workaround for a recurring failure, that knowledge remains trapped in private WhatsApp chats or is lost entirely upon retirement.

---

## Slide 2: The Solution

### FixVox — Voice-First Diagnostics Built for the Field
- **Hands-Free Speech Interaction:** Technicians describe the problem naturally (*"Washing machine thanni pogala"*, *"AC indoor unit is leaking water"*), and FixVox speaks the probable root cause and immediate safety steps aloud.
- **Deterministic Diagnostic Engine:** Rather than relying on black-box, unpredictable LLMs that can hallucinate unsafe steps, FixVox uses deterministic symptom-to-fault mapping backed by structured SQLite persistence.
- **Dual-Language First (en-IN & ta-IN):** Native speech recognition tuned for Indian accents and regional speech patterns.
- **Verified Technician Contribution:** A structured 6-step workflow that turns everyday workshop discoveries into structured, searchable community knowledge.

---

## Slide 3: Target Users & Realistic Market Sizing

### Realistic User Profiles & Estimates (India Focus)
1. **Independent Appliance Repair Technicians (~1.2M - 1.8M in India):**
   - Individual freelance technicians and neighborhood repair workshop operators fixing refrigerators, washing machines, microwaves, and water purifiers.
2. **Authorized Service Center Junior Technicians (~300,000):**
   - New apprentices working under authorized brands (LG, Samsung, IFB, Voltas) who need rapid symptom troubleshooting guides during home visits.
3. **Proactive DIY Homeowners & Handymen (~5M addressable urban households):**
   - Consumers seeking simple maintenance guidance (clearing washing machine coin traps, cleaning AC dust filters, replacing fan capacitors) before calling paid technicians.

*Note on Market Estimates: Estimates are based on industry labor statistics for informal appliance servicing in tier-1 to tier-3 Indian cities. FixVox does not claim existing active partnerships or verified user figures at this prototype stage.*

---

## Slide 4: Voice Technology, Costs & Fallback Strategy

### Sustainable Zero-Cost Architecture
- **Zero API Ingestion Costs:**
  - Standard voice bots rely on OpenAI Whisper ($0.006/min) + GPT-4o ($5/M tokens) + ElevenLabs ($0.15/1k chars). At 50,000 queries/month, typical LLM solutions cost $1,500 - $3,000/month.
  - FixVox uses **Browser Web Speech API (SpeechRecognition)** and **SpeechSynthesis API**.
  - **Marginal Cloud AI Cost: $0.00.**
- **Local Deterministic Fallback:**
  - Deterministic regex and token-based parser (`nlp_parser.py`) runs in sub-10 milliseconds on minimal CPU hardware without GPU acceleration.
- **Microphone & Network Fallback Strategy:**
  - If a device lacks a microphone or denies permissions, the UI automatically transitions to an editable text input with zero lost features.
  - If browser speech synthesis is unavailable, text responses are clearly highlighted on screen.

---

## Slide 5: Launch Strategy & User Acquisition

### Phase 1: Grassroots Technician Community Seeding (Months 1-3)
- Seed 200 high-quality, verified repair procedures covering top 20 appliance failure modes in urban India.
- Distribute FixVox as a progressive web app (PWA) via local technician vocational institutes (ITI - Industrial Training Institutes) and regional technician Telegram/WhatsApp groups in Chennai, Coimbatore, and Bengaluru.
- Encourage senior technicians to contribute with public workshop attribution and badges.

### Phase 2: Parts & Tools Integration (Months 4-6)
- Provide direct spare-part cross-referencing (e.g. 2.5 µF fan capacitors, 24V RO solenoid valves, universal PTC starter relays).
- Partner with local wholesale spare parts distributors for non-intrusive catalog listings.

### Phase 3: Regional Language Expansion (Months 7-12)
- Extend deterministic voice dictionaries to Hindi (`hi-IN`), Telugu (`te-IN`), and Kannada (`kn-IN`).
- Introduce offline-first SQLite synchronization for rural areas with erratic mobile data coverage.

---

## Slide 6: Safety & Operational Integrity

- **Safety Protocol First:**
  - Prominent electrical hazard warnings (230V mains isolation).
  - Explicit lethal charge alerts for microwave high-voltage capacitors (4,000V).
  - Pressurized refrigerant warnings.
- **Mandatory Submission Confirmation:**
  - Contributions cannot be saved accidentally or anonymously without explicit safety acknowledgment.
- **Open Standards & Portability:**
  - Runs in standard Docker containers with SQLite volume persistence on any lightweight Linux/Windows host.
