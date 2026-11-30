# FixVox — System Architecture & Technical Specification

> **Tagline:** Every Fix Has a Voice.  
> **Repository:** `E:\Desktop\Projects\FixVox`  
> **Release:** Round 2 Production Prototype

---

## 1. System Overview

FixVox is an offline-capable, voice-driven local repair knowledge network designed for appliance service technicians and households in India. It bridges practical field expertise with hands-free audio accessibility, allowing technicians to describe complex mechanical or electrical symptoms aloud and receive immediate, spoken diagnostic solutions.

### High-Level Architecture Diagram

```
+-------------------------------------------------------------------------------+
|                                CLIENT BROWSER                                 |
|                                                                               |
|  +---------------------------+       +-------------------------------------+  |
|  |   Web Speech API (STT)    |       |      SpeechSynthesis API (TTS)      |  |
|  |   (en-IN / ta-IN voice)   |       |    (Spoken Diagnostic Instructions) |  |
|  +-------------+-------------+       +------------------^------------------+  |
|                |                                        |                     |
|                v                                        |                     |
|  +---------------------------+                          |                     |
|  |     React 18 + Vite       |                          |                     |
|  |  (TypeScript, Lucide,     +--------------------------+                     |
|  |   Custom CSS Dark Theme)  |                                                |
|  +-------------+-------------+                                                |
+----------------|--------------------------------------------------------------+
                 | HTTP / REST (Port 3000)
                 v
+-------------------------------------------------------------------------------+
|                       DOCKER RUNTIME / NGINX PROXY                            |
|                                                                               |
|  +-------------------------------------------------------------------------+  |
|  | Nginx Reverse Proxy (Port 80 -> Exposed 3000:80)                        |  |
|  |  - Serves compiled React SPA assets with gzip compression               |  |
|  |  - Proxies /api/* to FastAPI backend container                          |  |
|  |  - Client-side routing fallback ($uri /index.html)                      |  |
|  +-------------------------------------+-----------------------------------+  |
+----------------------------------------|--------------------------------------+
                                         | Internal Docker Network (Port 8000)
                                         v
+-------------------------------------------------------------------------------+
|                          FASTAPI BACKEND SERVICE                              |
|                                                                               |
|  +-------------------------------------------------------------------------+  |
|  | FastAPI Application (Python 3.12, Uvicorn, Pydantic v2)                 |  |
|  |  - /api/health (Service & SQLite readiness probe)                       |  |
|  |  - /api/stats (Real counters: total, sample, user, searches)            |  |
|  |  - /api/repairs (Filterable CRUD, category & source isolation)          |  |
|  |  - /api/repairs/search (Deterministic NLP extraction & ranked scoring)  |  |
|  |  - /api/contributions (Technician-authored peer fixes)                  |  |
|  |  - /api/history (Persistent query and match auditing)                   |  |
|  +-------------------------------------+-----------------------------------+  |
|                                        |                                      |
|  +-------------------------------------v-----------------------------------+  |
|  | Deterministic NLP & Rule-Based Matcher (nlp_parser.py)                  |  |
|  |  - English + Tamil + Tanglish keyword and symptom phrase dictionaries  |  |
|  |  - Multi-tier scoring: Category (35) + Symptom (25) + Keywords (10)     |  |
|  |  - Generates human-readable match explanations & spoken TTS responses   |  |
|  +-------------------------------------+-----------------------------------+  |
|                                        |                                      |
|                                        v                                      |
|  +-------------------------------------------------------------------------+  |
|  | SQLite Embedded Relational Database                                     |  |
|  |  - Tables: repairs, search_history                                      |  |
|  |  - Persistent Docker Volume: fixvox_sqlite_data -> /app/data/fixvox.db   |  |
|  +-------------------------------------------------------------------------+  |
+-------------------------------------------------------------------------------+
```

---

## 2. Core Design Principles

1. **Zero External API Dependencies & 100% Free Operation:**
   No paid OpenAI, Gemini, Claude, ElevenLabs, or cloud speech keys are required. FixVox leverages native browser standards (Web Speech API and Web Speech Synthesis) paired with a deterministic local Python NLP extractor and SQLite.

2. **Deterministic & Transparent Diagnostic Matching:**
   LLMs can hallucinate non-existent repair procedures or overlook lethal high-voltage warnings. FixVox enforces deterministic extraction rules and returns explicit, auditable match reasons (e.g., *"Matched appliance category: Washing Machine"*, *"Matched symptom pattern: 'water not draining' / drain pump blockage"*).

3. **Multi-Lingual Voice Support (en-IN & ta-IN):**
   Tailored for Indian repair ecosystems, supporting Indian English (`en-IN`), native Tamil (`ta-IN`), and conversational Tanglish (Tamil phrases transliterated into English script, such as *"thanni pogala"*, *"cooling aagala"*).

4. **Graceful Degradation:**
   If a user visits from an unsupported browser or denies microphone access, FixVox displays clear instructions and immediately provides full keyboard text search without degrading core functionality.

5. **Data Provenance & Source Isolation:**
   All 14 preloaded demonstration records are explicitly tagged as `record_source: 'sample'`. Technician contributions submitted via the guided multi-step form are isolated as `record_source: 'technician'`.

---

## 3. Data Schema & Persistence

### `repairs` Table

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | INTEGER | PRIMARY KEY AUTOINCREMENT | Unique repair identifier |
| `appliance_name` | TEXT | NOT NULL | Appliance name (e.g. Front Load Washing Machine) |
| `appliance_category`| TEXT | NOT NULL | Category (Washing Machine, Refrigerator, etc.) |
| `brand` | TEXT | NULLABLE | Brand if known (LG, Samsung, Whirlpool) |
| `reported_problem` | TEXT | NOT NULL | Customer/Technician problem description |
| `symptoms` | TEXT (JSON) | NOT NULL | Array of observable symptom strings |
| `possible_diagnosis`| TEXT | NOT NULL | Probable root cause |
| `repair_steps` | TEXT (JSON) | NOT NULL | Array of step-by-step instructions |
| `required_tools` | TEXT (JSON) | NOT NULL | Array of required tools/equipment |
| `safety_warnings` | TEXT | NOT NULL | Mandatory electrical and hazard warnings |
| `technician_notes` | TEXT | NULLABLE | Practical field pro-tips |
| `language` | TEXT | NOT NULL DEFAULT 'en-IN' | Language code |
| `contributor_name` | TEXT | NOT NULL | Author or demonstration label |
| `record_source` | TEXT | NOT NULL | `'sample'` or `'technician'` |
| `created_at` | TEXT | NOT NULL | ISO 8601 UTC timestamp |

### `search_history` Table

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | INTEGER | PRIMARY KEY AUTOINCREMENT | Unique search record ID |
| `query` | TEXT | NOT NULL | Query string |
| `language` | TEXT | NOT NULL | Language selected during search |
| `detected_category`| TEXT | NULLABLE | Category isolated by NLP parser |
| `detected_symptoms`| TEXT | NULLABLE | Comma-separated list of symptoms |
| `match_count` | INTEGER | NOT NULL DEFAULT 0 | Number of relevant records returned |
| `created_at` | TEXT | NOT NULL | ISO 8601 UTC timestamp |

---

## 4. Application Security & Safety Protocol

1. **SQL Injection Defense:** All queries use SQLite parameterized statements (`?` placeholders).
2. **Input Validation:** Strict Pydantic v2 schemas enforce minimum field lengths and structural requirements before write operations.
3. **Physical Safety Protocol:**
   - Prominent warnings accompany every repair record.
   - Specific warnings are hard-coded for dangerous components:
     - Microwave ovens: High-voltage capacitor warning (retains 4,000V lethal charge even when unplugged).
     - Refrigerators & ACs: Pressurized refrigerant lines and closed-loop systems require certified equipment.
     - Electrical equipment: Disconnect 230V mains power before removing access panels.
4. **Scope & Authentication Limitation:**
   - As an unauthenticated hackathon prototype, multi-user isolation and login sessions are not implemented. All users share the persistent SQLite storage.
