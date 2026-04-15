#  AI Resume Analyzer (MERN Stack)

A full-stack AI-powered Resume Analyzer that helps users evaluate their resumes against job descriptions and get intelligent insights, match scores, and improvement suggestions.

---
##  Live Demo
 https://resume-analyser-frontend-t40n.onrender.com
##  Project Overview

This project allows users to upload their resumes (PDF), extract key information, and analyze it using AI models like OpenAI and Gemini. It compares resumes with job descriptions and provides meaningful feedback to improve chances of selection.

The goal of this project is to simulate how modern hiring systems work and give users a real-world tool to optimize their resumes.

---

##  Features

-  Upload Resume (PDF)
-  AI-based Resume Analysis (OpenAI + Gemini)
-  Match Percentage Calculation
-  Extract Skills & Key Information
-  Compare Resume with Job Description
-  Suggestions for Improvement
-  User Authentication (Login / Signup)
-  Analysis History Tracking
- Responsive UI

---

## Tech Stack

### Frontend:
- React.js
- Tailwind CSS
- Axios

### Backend:
- Node.js
- Express.js

### Database:
- MongoDB (MongoDB Atlas)

### AI Integration:
- OpenAI API
- Google Gemini API

### Deployment:
- Backend: Render
- Database: MongoDB Atlas

---

##  How It Works

1. User uploads a resume (PDF format)
2. Backend extracts text from the resume
3. Extracted data is sent to AI (OpenAI / Gemini)
4. AI analyzes:
   - Skills
   - Experience
   - Keywords
5. Resume is compared with Job Description
6. System returns:
   - Match percentage
   - Missing skills
   - Suggestions

---

##  Screenshots

<!-- Add your screenshots here -->
- Upload Page
- Dashboard
- Analysis Result

---

##  Live Demo

👉 Coming Soon (Hosted on Render)

---

##  Project Structure




AI-Resume-Analyzer/
│
├── frontend/                    # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── assets/             # images, icons
│   │   ├── components/         # reusable components
│   │   ├── pages/              # pages (Login, Dashboard, Upload)
│   │   ├── hooks/              # custom hooks
│   │   ├── context/            # auth / global state
│   │   ├── services/           # API calls (axios)
│   │   ├── utils/              # helper functions
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── backend/                     # Node + Express Backend
│   ├── controllers/             # business logic
│   │   ├── authController.js
│   │   ├── resumeController.js
│   │   ├── analysisController.js
│   │   └── historyController.js
│   │
│   ├── routes/                  # API routes
│   │   ├── authRoutes.js
│   │   ├── resumeRoutes.js
│   │   ├── analysisRoutes.js
│   │   └── historyRoutes.js
│   │
│   ├── models/                  # MongoDB models
│   │   ├── User.js
│   │   └── Analysis.js
│   │
│   ├── middleware/              # middleware
│   │   ├── authMiddleware.js
│   │   └── uploadMiddleware.js
│   │
│   ├── services/                # AI + external services
│   │   ├── openaiService.js
│   │   ├── geminiService.js
│   │
│   ├── utils/                   # helper utils
│   │   ├── db.js
│   │   └── pdfParser.js
│   │
│   ├── config/                  # config files
│   │   └── env.js
│   │
│   ├── uploads/                 # resume files
│   │
│   ├── server.js                # entry point
│   └── package.json
│
├── screenshots/                 # README screenshots
│   ├── upload.png
│   ├── dashboard.png
│   └── login.png
│
├── .env                         # environment variables
├── .gitignore
├── README.md
└── package.json




---

##  Key Highlights

- Built a real-world AI-based application using MERN stack
- Integrated OpenAI and Gemini APIs for intelligent analysis
- Implemented secure authentication system using JWT
- Designed scalable backend with proper MVC structure
- Used MongoDB Atlas for cloud database management

---

##  Future Improvements

-  Resume download report (PDF)
-  Advanced analytics dashboard
-  Better AI scoring system
-  Dark mode UI
-  Graph-based insights

---

##  Author

**Mohammed Hasnain**

---

##  Final Note

This project was built to understand real-world hiring systems and improve practical development skills by combining frontend, backend, and AI technologies into one complete application.



## 📸 Screenshots


## Home Page
![screenshots/Home](image-1.png)

##  sign up Page
![screenshots/signup](image-2.png)


##  Login Page
!![Screenshots/Login](image-3.png)

### Upload Page

![screenshots/upload](image.png)


## History And Result Page

![screenshots/History Ans Result Page](image-4.png)
![screenshots/History Ans Result Page](image-5.png)
![screenshots/History Ans Result Page](image-6.png)
![screenshots/History Ans Result Page](image-7.png)







------------------------------------------------Second Readme 2------------------------------------------- ------------------------------------------------Second Readme 22--------------------------------------------

# SkillScan AI — Resume Skill Gap Analyzer

> A production-ready SaaS application that analyzes resumes against job descriptions using AI, providing ATS scores, skill gap analysis, missing keywords, and actionable improvement tips.

![Tech Stack](https://img.shields.io/badge/Stack-MERN-blue) ![AI](https://img.shields.io/badge/AI-GPT--4%20%7C%20Gemini-green) ![License](https://img.shields.io/badge/License-MIT-yellow)

---

## 📋 Features

- **ATS Score (0–100)** — How well your resume matches ATS criteria
- **Skill Gap Analysis** — Matched vs. missing skills with visual tags
- **Missing Keywords** — Keywords ATS systems scan for
- **AI Career Coaching** — GPT-4 powered feedback and improvement plan
- **Interactive Charts** — Radar + bar charts for all metrics
- **Resume History** — Store and review past analyses
- **JWT Authentication** — Secure user accounts
- **PDF Parsing** — Extract text from any PDF resume

---

## 🏗️ Project Structure

```
ai-resume-analyzer/
├── backend/
│   ├── controllers/
│   │   ├── authController.js       # Login/register logic
│   │   ├── resumeController.js     # PDF upload + parsing
│   │   ├── analysisController.js   # AI analysis orchestration
│   │   └── historyController.js    # CRUD for past analyses
│   ├── middleware/
│   │   ├── auth.js                 # JWT authentication guard
│   │   └── upload.js               # Multer PDF upload config
│   ├── models/
│   │   ├── User.js                 # Mongoose user schema
│   │   └── Analysis.js             # Mongoose analysis schema
│   ├── routes/
│   │   ├── auth.js                 # /api/auth/*
│   │   ├── resume.js               # /api/resume/*
│   │   ├── analysis.js             # /api/analyze/*
│   │   └── history.js              # /api/history/*
│   ├── utils/
│   │   ├── db.js                   # MongoDB connection
│   │   └── aiService.js            # OpenAI + Gemini integration
│   ├── server.js                   # Express app entry point
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── ScoreCircle.jsx     # Animated circular progress
    │   │   └── ProgressBar.jsx     # Animated progress bars
    │   ├── context/
    │   │   └── AuthContext.jsx     # Global auth state
    │   ├── pages/
    │   │   ├── LandingPage.jsx
    │   │   ├── LoginPage.jsx
    │   │   ├── RegisterPage.jsx
    │   │   ├── DashboardPage.jsx   # Upload + analyze
    │   │   ├── ResultsPage.jsx     # Full results display
    │   │   └── HistoryPage.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── package.json
    ├── vite.config.js
    └── tailwind.config.js
```

---

## 🚀 Local Setup

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- OpenAI API key **or** Google Gemini API key

### Step 1: Clone and Install

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### Step 2: Configure Environment

```bash
# Backend
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/ai-resume-analyzer
JWT_SECRET=your_super_secret_key_minimum_32_chars_change_me
JWT_EXPIRES_IN=7d

# Choose ONE:
OPENAI_API_KEY=sk-your-openai-key
# OR
GEMINI_API_KEY=your-gemini-key
AI_PROVIDER=openai   # 'openai' or 'gemini'

FRONTEND_URL=http://localhost:5173
```

```bash
# Frontend
cd frontend
echo "VITE_API_URL=http://localhost:5000/api" > .env
```

### Step 3: Start Services

Terminal 1 — Backend:
```bash
cd backend
npm run dev
# Server starts at http://localhost:5000
```

Terminal 2 — Frontend:
```bash
cd frontend
npm run dev
# App starts at http://localhost:5173
```

Open http://localhost:5173 and start analyzing!

---

## 🔑 API Reference

### Auth

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | ❌ | Create account |
| POST | `/api/auth/login` | ❌ | Get JWT token |
| GET | `/api/auth/profile` | ✅ | Get user info |

### Resume

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/resume/upload` | ✅ | Upload PDF, returns extracted text |

### Analysis

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/analyze` | ✅ | Run AI analysis |
| GET | `/api/analyze/:id` | ✅ | Fetch one analysis |

### History

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/history` | ✅ | Get paginated history |
| DELETE | `/api/history/:id` | ✅ | Delete an analysis |

---

## 🤖 AI Prompt Architecture

The AI analysis uses a structured prompt that returns a JSON object with:

```javascript
{
  atsScore: 0-100,               // Overall ATS compatibility
  skillMatchPercentage: 0-100,   // % of required skills found
  resumeStrengthScore: 0-100,    // Document quality score
  experienceMatch: 0-100,        // Experience level alignment
  educationMatch: 0-100,         // Education fit
  jobTitle: string,
  company: string,
  matchedSkills: string[],       // Skills found in resume
  missingSkills: string[],       // Required skills not found
  missingKeywords: string[],     // ATS keywords to add
  strengths: string[],           // Resume strengths
  weaknesses: string[],          // Areas to improve
  aiFeedback: string,            // 3-4 paragraph coaching text
  improvementTips: [             // Prioritized action items
    { category, tip, priority: 'high'|'medium'|'low' }
  ]
}
```

Temperature is set to 0.3 for consistent, factual analysis. The system supports automatic fallback between OpenAI and Gemini if one fails.

---

## 🔒 Security Features

- **bcryptjs** with 12 salt rounds for password hashing
- **JWT** with configurable expiry (default 7 days)
- **Helmet.js** for HTTP security headers
- **Rate limiting**: 100 req/15min general, 20 req/hour for analysis
- **Input validation** with express-validator
- **File validation**: PDF-only, 5MB max
- **CORS** restricted to frontend origin
- **PDF files deleted** after text extraction (no persistent file storage)

---

## ☁️ Deployment

### Backend — Railway / Render / Fly.io

1. Push to GitHub
2. Connect to Railway/Render
3. Set environment variables (same as .env)
4. Deploy — it auto-detects Node.js

```bash
# Or deploy to Railway CLI
railway login
railway init
railway up
```

### Frontend — Vercel

1. Push frontend folder to GitHub
2. Import to Vercel
3. Set build command: `npm run build`
4. Set output dir: `dist`
5. Add env var: `VITE_API_URL=https://your-backend.railway.app/api`

```bash
# Or deploy via CLI
cd frontend
npx vercel --prod
```

### MongoDB — MongoDB Atlas

1. Create free cluster at mongodb.com/atlas
2. Create database user
3. Whitelist `0.0.0.0/0` for IP access
4. Copy connection string to `MONGODB_URI`

### Docker (full stack)

```dockerfile
# Backend Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN mkdir -p uploads
EXPOSE 5000
CMD ["node", "server.js"]
```

```yaml
# docker-compose.yml
version: '3.8'
services:
  backend:
    build: ./backend
    ports: ["5000:5000"]
    environment:
      - MONGODB_URI=mongodb://mongo:27017/ai-resume-analyzer
      - JWT_SECRET=change_me
      - OPENAI_API_KEY=${OPENAI_API_KEY}
    depends_on: [mongo]

  frontend:
    build: ./frontend
    ports: ["80:80"]

  mongo:
    image: mongo:7
    volumes: [mongo_data:/data/db]

volumes:
  mongo_data:
```

---

## 📊 MongoDB Schemas

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique, indexed),
  password: String (bcrypt hashed, not returned in queries),
  plan: 'free' | 'pro' | 'enterprise',
  analysisCount: Number,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Analyses Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User, indexed),
  resumeText: String,
  originalFileName: String,
  jobDescription: String,
  jobTitle: String,
  company: String,
  atsScore: Number (0-100),
  skillMatchPercentage: Number (0-100),
  resumeStrengthScore: Number (0-100),
  experienceMatch: Number (0-100),
  educationMatch: Number (0-100),
  matchedSkills: [String],
  missingSkills: [String],
  missingKeywords: [String],
  strengths: [String],
  weaknesses: [String],
  aiFeedback: String,
  improvementTips: [{ category, tip, priority }],
  status: 'processing' | 'completed' | 'failed',
  createdAt: Date
}
```

---

## 🔧 Getting AI API Keys

### OpenAI (Recommended)
1. Go to platform.openai.com
2. Create account → API Keys → Create new key
3. Copy key to `OPENAI_API_KEY`
4. Model used: `gpt-4o-mini` (cost-effective, ~$0.002 per analysis)

### Google Gemini (Free tier available)
1. Go to aistudio.google.com
2. Get API Key → Copy
3. Set `GEMINI_API_KEY` and `AI_PROVIDER=gemini`

---

## 📦 Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `MONGODB_URI` | ✅ | MongoDB connection string |
| `JWT_SECRET` | ✅ | Min 32 char secret |
| `OPENAI_API_KEY` | ⚡ | OpenAI key (if using OpenAI) |
| `GEMINI_API_KEY` | ⚡ | Gemini key (if using Gemini) |
| `AI_PROVIDER` | ✅ | `openai` or `gemini` |
| `PORT` | ❌ | Default: 5000 |
| `NODE_ENV` | ❌ | `development` or `production` |
| `FRONTEND_URL` | ❌ | For CORS (default: localhost:5173) |
| `JWT_EXPIRES_IN` | ❌ | Default: `7d` |
| `MAX_FILE_SIZE` | ❌ | Default: 5242880 (5MB) |

---

## 🚀 Extending the Application

**Add email verification:** Use Nodemailer + crypto token
**Add payments:** Stripe for Pro plan (more analyses/month)  
**Add resume builder:** Export improved resume as PDF  
**Add job scraping:** Auto-fetch JD from LinkedIn URLs  
**Add team features:** Share analyses within an org  

---

Built with ❤️ for job seekers worldwide.



