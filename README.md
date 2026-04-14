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
