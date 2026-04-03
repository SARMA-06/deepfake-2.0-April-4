# RealityLens / TRUSTLIVE: AI Fake Detection System

This project is a state-of-the-art AI-powered platform designed to detect deepfakes, synthetic media, and disinformation. It features a high-performance cybersecurity dashboard and a multi-engine trust pipeline.

## 📁 Project Structure

```text
fake-analysis/
│
├── frontend/      # React + Vite Dashboard (formerly trustlive-dashboard)
│   ├── package.json
│   ├── index.html
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       └── pages/
│           ├── BlueTeam.jsx
│           ├── WhiteTeam.jsx
│           ├── YellowTeam.jsx
│           └── Dashboard.jsx
│
├── backend/       # Python Flask Server (formerly trustlive-backend)
│   ├── app.py      # Entry Point
│   ├── requirements.txt
│   └── app/        # Logic & Engines
│
└── archive/       # Legacy Verisight components (moved for cleanup)
```

## ⚙️ How to Run

### 1. Start the Backend (Flask)
```bash
cd backend
# Activate virtual environment
.\venv\Scripts\activate
# Run server
python app.py
```

### 2. Start the Frontend (React + Vite)
```bash
cd frontend
# Install dependencies (if needed)
npm install
# Start development server
npm run dev
```

## 🚀 Features
- **Multi-Engine Trust Pipeline**: vision, text, and acoustic engines.
- **SOAR Framework**: Automated incident response and containment.
- **Mission Control Dashboard**: Premium dark-mode UI for real-time monitoring.
