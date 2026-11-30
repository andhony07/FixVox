# FixVox — Hackathon Demonstration Script (5-Minute Walkthrough)

> **Presenter Role:** Full-Stack & Product Engineer  
> **Target Audience:** Hackathon Judges, Technical Evaluators, Appliance Technicians  
> **Tagline:** Every Fix Has a Voice.

---

## Act 1: The Problem & Vision (1 Minute)

> **Presenter:**
> *"In India and across developing markets, millions of appliance repair technicians and DIY homeowners face a daily friction point: when your hands are covered in grease, holding a multimeter or a wrench, typing on a phone screen to find a repair manual is clumsy and hazardous.
>
> Furthermore, real field knowledge is scattered in informal WhatsApp groups or lost when senior technicians retire.
>
> Welcome to **FixVox — Voice-Powered Local Repair Knowledge Network**. Every fix has a voice. FixVox requires **zero paid external AI keys**, operates on a 100% deterministic local SQLite engine, and communicates in both English and Tamil."*

---

## Act 2: Core Voice Assistant Demo (1.5 Minutes)

### Step 1: Open Voice Assistant
1. Navigate to **Voice Assistant** from the desktop sidebar or click **"Start Speaking"** on the Home dashboard.
2. Observe the technical console: dark navy theme, live audio waveform visualizer, and dual `en-IN` / `ta-IN` language switch.

### Step 2: The Canonical Voice Query
1. Click the large microphone button (or select the quick preset: *"Washing Machine Not Draining"*).
2. **Speak clearly into the microphone:**  
   > *"My washing machine is running, but water is not draining."*
3. The Web Speech API captures speech in real time with live waveform animation.
4. When finished, FixVox automatically transitions to `processing`.
5. **Inspect the Deterministic Extraction Panel:**
   - **Identified Appliance:** `Washing Machine`
   - **Identified Symptoms:** `Water draining failure`
   - **Extracted Keywords:** `washing, water, draining`
6. **Listen to the Spoken Diagnostic Output:**
   FixVox automatically speaks aloud:
   > *"Probable diagnosis for this Front Load Washing Machine: Drain pump coin trap / lint filter clogged with debris or damaged pump impeller. First step: Disconnect the appliance from the 230V AC mains wall socket."*
7. **Inspect the Ranked Match Cards:**
   Point out the match score and transparent reasons:  
   *`Matched appliance category: Washing Machine`*  
   *`Matched symptom: Water draining failure`*

---

## Act 3: Tamil & Tanglish Language Demo (45 Seconds)

1. Switch the language toggle to **தமிழ் (ta-IN)**.
2. Click the preset: *"குளிர்சாதனப் பெட்டி குளிர்ச்சி இல்லை"* (or *"Washing machine thanni pogala"*).
3. Observe how the deterministic parser maps colloquial Tamil terminology into structured refrigerator and cooling malfunction diagnosis:
   - Root Cause: Defrost system heater/bimetal thermostat failure.
   - Spoken Tamil or English diagnostic response rendered.
4. Highlight that FixVox respects local linguistic nuances without pretending a cloud LLM is running.

---

## Act 4: Technician Knowledge Contribution (1 Minute)

> **Presenter:**
> *"FixVox is not just a search tool; it is a peer-to-peer knowledge network where certified technicians author field-tested solutions."*

1. Click **Contribute Repair** in the sidebar.
2. Follow the 6-step guided wizard:
   - **Step 1 (Appliance):** Select `Microwave Oven`, enter `Convection Microwave`.
   - **Step 2 (Problem):** Click **Dictate with Voice** to speak: *"Turntable motor grinding loudly while heating plate"*.
   - **Step 3 (Diagnosis):** Enter: *"Cracked turntable roller ring guide or defective synchronous drive motor"*.
   - **Step 4 (Procedure):** Add 2 sequential steps:
     1. *"Disconnect 230V mains plug completely."*
     2. *"Inspect plastic roller ring and test synchronous motor continuity."*
   - **Step 5 (Tools & Safety):** Note that safety warnings are mandatory. Enter: *"ELECTRICAL SAFETY: Disconnect mains power before servicing."*
   - **Step 6 (Review & Explicit Confirmation):** Inspect the generated preview card. Check the mandatory confirmation checkbox (*"I confirm that I have verified these diagnostic steps for electrical compliance."*).
   - Click **Confirm & Publish Record**.
3. Point out the success screen: Record is immediately saved to SQLite with `record_source: 'technician'`.
4. Navigate to **My Contributions** to demonstrate that technician-authored records are clearly distinguished from baseline sample data.

---

## Act 5: Explore Library & Audio Accessibility (45 Seconds)

1. Navigate to **Explore Repairs**.
2. Filter by category (e.g., `Microwave Oven`, `Air Conditioner`).
3. Click on **Solo / Convection Microwave Oven**:
   - Highlight the prominent **Lethal High-Voltage Capacitor Warning** (4,000V hazard).
   - Click the **Listen** button to hear each individual repair step read aloud.
4. Navigate to **Search History** to show that every query, language, timestamp, and match count is permanently logged in SQLite and can be repeated with one click.

---

## Conclusion & Key Takeaways

- **Self-Contained & Cost-Free:** Zero mandatory external API keys.
- **Immediate Startup:** Runs via `docker compose up --build` on port 3000.
- **Safety First:** Electrical hazard protocols built into every screen.
- **Ready for Technicians:** Built with the `design-taste-frontend` technical SaaS aesthetic.
