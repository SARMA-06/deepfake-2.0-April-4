# RealityLens: AI Fake Detection System

RealityLens is a state-of-the-art AI-powered platform designed to detect deepfakes, synthetic media, and disinformation across videos, images, and news articles. Built for a production-ready environment and presented with a futuristic UI.

## 📁 Project Structure

```text
deepfake/
│
├── verisight-frontend/      # React + Vite Frontend
│   ├── package.json
│   ├── index.html
│   ├── tailwind.config.js
│   ├── vite.config.js
│   ├── postcss.config.js
│   └── src/
│       ├── main.jsx         # React Entry Point
│       ├── App.jsx          # App Router
│       ├── index.css        # Tailwind & Custom Styles
│       ├── components/      # UI Components
│       │   ├── Navbar.jsx
│       │   ├── UploadBox.jsx
│       │   ├── TruthMeter.jsx
│       │   ├── ExplanationPanel.jsx
│       │   ├── Loader.jsx
│       │   └── ChatAssistant.jsx
│       ├── pages/           # Application Pages
│       │   ├── Home.jsx
│       │   ├── VideoAnalysis.jsx
│       │   ├── ImageAnalysis.jsx
│       │   ├── NewsAnalysis.jsx
│       │   └── Dashboard.jsx
│       └── services/
│           └── api.js       # Axios Backend Communication
│
└── verisight-backend/       # FastAPI Python Backend
    ├── requirements.txt
    └── app/
        ├── main.py          # FastAPI Entry Point (CORS + Routing)
        └── routes/          # API Endpoints
            ├── __init__.py
            ├── video.py     # Endpoint: /api/video/analyze
            ├── image.py     # Endpoint: /api/image/analyze
            └── news.py      # Endpoint: /api/news/analyze
```

## ⚙️ Step-by-Step Run Instructions

### 1. Start the Backend (FastAPI)
The backend requires Python 3.9+.

```bash
cd verisight-backend
# Create and activate a virtual environment
python -m venv venv
# Windows:
venv\Scripts\activate
# Mac/Linux:
# source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the FastAPI server via Uvicorn
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```
*The backend will be available at `http://localhost:8000`. You can inspect the Swagger documentation at `http://localhost:8000/docs`.*

### 2. Start the Frontend (React + Vite)
The frontend requires Node.js v18+.

```bash
cd verisight-frontend

# Install node modules
npm install

# Start the development server
npm run dev
```
*The frontend will run at `http://localhost:5173`. Open this URL in your browser to experience RealityLens.*

## 🔥 Sample Outputs (API Simulator)

**Video Analysis:** Returns `real_percentage: 12.5%`, flagging unnatural rPPG pulse, un-synced audio-visual, and jittering facial boundaries.

**Image Analysis:** Evaluates via simulated Error Level Analysis (ELA) and outputs `real_percentage: 92.1%`, concluding image manipulations are untraceable.

**News Text Analysis:** Flags text with `fake_percentage: 75.0%` citing high emotional valence, clickbait sentiment, and an untrusted origin domain.

## 🚀 Tech Stack Highlights
* **Frontend:** React 18, Vite, Tailwind CSS, Framer Motion for premium animations, Lucide React (Icons).
* **Backend:** Python, FastAPI, Async Processing
* **Explainable AI:** Multi-modal analysis providing deterministic insights rather than abstract outputs.
