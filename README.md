# 🩺 AI Healthcare Voice Assistant

A comprehensive full-stack healthcare application to build a Real-Time Voice AI Agent that can communicate with patients and manage clinical appointments automatically through voice conversations.

---

## 🌟 Overview

This 2Care AI assistant streamlines the patient care journey by providing:
- **Intelligent Voice Triage**: Natural language symptom collection and analysis
- **AI-Powered Diagnosis**: Advanced symptom normalization and specialist recommendation
- **Smart Doctor Matching**: Automated healthcare provider lookup based on specialization
- **Seamless Booking**: Integrated appointment scheduling with payment processing
- **Conversational Interface**: Intuitive voice-enabled user experience

---


## 🔄 System Architecture & User Flow

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                           🎤 VOICE-ENABLED USER INTERFACE                           │
│                                  (React Frontend)                                   │
└─────────────────────┬───────────────────────────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                              🔐 USER AUTHENTICATION                                 │
│  ┌─────────────────┐    ┌──────────────────┐    ┌─────────────────────────────────┐ │
│  │   User Login    │───▶│  FastAPI Backend │───▶│     PostgreSQL Database        │ │
│  │ (Email/Password)│    │   sp_login_user  │    │      (users table)              │ │
│  └─────────────────┘    └──────────────────┘    └─────────────────────────────────┘ │
└─────────────────────┬───────────────────────────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                          🎙️ VOICE SYMPTOM COLLECTION                               │
│  ┌─────────────────┐    ┌──────────────────┐    ┌─────────────────────────────────┐ │
│  │  Web Speech API │───▶│ Speech-to-Text   │───▶│    Symptom Phrases Array       │ │
│  │  (Microphone)   │    │   Conversion     │    │   ["headache", "fever", ...]    │ │
│  └─────────────────┘    └──────────────────┘    └─────────────────────────────────┘ │
└─────────────────────┬───────────────────────────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                        🤖 AI-POWERED SYMPTOM ANALYSIS                              │
│                              (LangGraph Workflow)                                   │
│  ┌─────────────────┐    ┌──────────────────┐    ┌─────────────────────────────────┐ │
│  │   Raw Symptoms  │───▶│  Gemini/GPT-4    │───▶│   Normalized Symptoms          │ │
│  │   Processing    │    │   AI Analysis    │    │ ["migraine", "pyrexia", ...]    │ │
│  └─────────────────┘    └──────────────────┘    └─────────────────────────────────┘ │
│                                  │                                                  │
│                                  ▼                                                  │
│  ┌─────────────────┐    ┌──────────────────┐    ┌─────────────────────────────────┐ │
│  │   Specialist    │◀───│   AI Mapping     │◀───│     Symptom Analysis           │ │
│  │ Recommendation  │    │    Algorithm     │    │      & Classification           │ │
│  └─────────────────┘    └──────────────────┘    └─────────────────────────────────┘ │
└─────────────────────┬───────────────────────────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                          🏥 DOCTOR MATCHING & RETRIEVAL                            │
│  ┌─────────────────┐    ┌──────────────────┐    ┌─────────────────────────────────┐ │
│  │   Specialist    │───▶│     FastAPI      │───▶│      PostgreSQL Query          │ │
│  │     Types       │    │sp_get_doctors_by │    │    (doctors table filter)       │ │
│  │ ["cardiology",  │    │   _specialist    │    │                                 │ │
│  │ "neurology"]    │    │                  │    │                                 │ │
│  └─────────────────┘    └──────────────────┘    └─────────────────────────────────┘ │
│                                  │                                                  │
│                                  ▼                                                  │
│  ┌─────────────────┐    ┌──────────────────┐    ┌─────────────────────────────────┐ │
│  │  Available      │◀───│   Doctor List    │◀───│     Available Time Slots       │ │
│  │   Doctors       │    │   with Slots     │    │        & Schedules              │ │
│  └─────────────────┘    └──────────────────┘    └─────────────────────────────────┘ │
└─────────────────────┬───────────────────────────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                           📅 APPOINTMENT BOOKING                                   │
│  ┌─────────────────┐    ┌──────────────────┐    ┌─────────────────────────────────┐ │
│  │   User Selects  │───▶│     Patient      │───▶│       Appointment              │ │
│  │ Doctor & Slot   │    │   Information    │    │      Confirmation               │ │
│  │                 │    │sp_get_patient_   │    │  sp_create_appointment          │ │
│  │                 │    │    details       │    │                                 │ │
│  └─────────────────┘    └──────────────────┘    └─────────────────────────────────┘ │
└─────────────────────┬───────────────────────────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                          ✅ COMPLETE HEALTHCARE JOURNEY                            │
│                                                                                     │
│  🎤 Voice Input → 🤖 AI Analysis → 🏥 Doctor Match → 📅 Booking                   │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

## 🏗️ Technical Architecture Overview

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│                 │    │                 │    │                 │    │                 │
│   FRONTEND      │◀──▶│    BACKEND      │◀──▶│    DATABASE     │◀──▶│   EXTERNAL   │
│                 │    │                 │    │                 │    │   SERVICES      │
│  • React        │    │  • FastAPI      │    │  • PostgreSQL   │    │  • Gemini API   │
│  • Web Speech   │    │  • LangGraph    │    │  • Stored Procs │    │  • OpenAI API   │
│  • JavaScript   │    │  • Python       │    │  • Functions    │    │                 │
│                 │    │                 │    │                 │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘    └─────────────────┘
        │                        │                        │                        │
        └────────────────────────┼────────────────────────┼────────────────────────┘
                                 │                        │
                            HTTP/REST API            SQL Queries
                         (JSON Data Exchange)    (Stored Procedures)
```

---

## ✨ Key Features

### 🎤 Voice-Enabled Interaction
- Real-time speech-to-text conversion using Web Speech API
- Natural language processing for symptom collection
- Voice-guided patient triage workflow

### 🤖 AI-Powered Medical Intelligence
- Integration with Gemini and GPT-4 for symptom analysis
- LangGraph-based symptom normalization
- Intelligent specialist mapping and recommendations

### 🏥 2Care Healthcare Management
- Comprehensive doctor database with specialization filtering
- PostgreSQL-powered efficient data retrieval
- Automated appointment scheduling system

---

## 🛠️ Technology Stack

| Component | Technology | Purpose |
|-----------|------------|---------|
| **Frontend** | React, CSS, JavaScript | User interface and voice interactions |
| **Backend** | FastAPI, Python | API services and business logic |
| **Database** | PostgreSQL | Data persistence and stored procedures |
| **Voice** | Web Speech API | Speech recognition and synthesis |

---

## 📂 Project Architecture

```
2Care-ai-assistant/
├── backend/                    # FastAPI backend services
│   ├── main.py                # Application entry point
│   ├── agents/                # LangGraph AI agents
│   ├── db/                    # Database connections and queries
│   ├── models.py              # Data models and schemas
│   ├── config.py              # Configuration management
│   └── .env                   # Environment variables 
│
├── frontend/                   # React frontend application
│   ├── components/            # Reusable UI components
│   ├── pages/                 # Application pages/views
│   └── .env.local             # Frontend environment variables
│
├── sql/                       # Database schema and functions
│   ├── schema.sql             # Database table definitions
│   └── functions/             # PostgreSQL stored procedures
│       ├── create_login_function.sql
│       ├── create_appointment_function.sql
│       ├── get_patient_details.sql
│       └── get_doctors_by_specialist.sql
│
├── requirements.txt           # Python dependencies
├── package.json              # Node.js dependencies
├── .gitignore                # Git ignore rules
└── README.md                 # Project documentation
```

---

## 🏃‍♂️ Running the Application

1. **Start PostgreSQL service**
2. **Launch Backend**: `uvicorn main:app --reload` (from `backend/` directory)
3. **Launch Frontend**: `npm run dev` (from root directory)
4. **Access Application**: Navigate to `http://localhost:5178`

---

## 🚀 Deployment

### Backend Deployment
- Configure production database credentials
- Set up environment variables on hosting platform
- Deploy using platforms like Heroku, Railway, or DigitalOcean

### Frontend Deployment
- Build production bundle: `npm run build`
- Deploy to Vercel, Netlify, or similar platforms
- Update CORS settings in backend for production domain

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

**Built with ❤️ for better healthcare accessibility**
