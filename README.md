# FRANZOR Resume Builder

An AI-assisted resume builder: create resumes with 4 customizable templates,
improve wording with AI, check your ATS keyword match, generate cover letters,
track a resume score, and export a polished PDF. Fully responsive (mobile,
tablet, desktop).

## What's included (working MVP)

- **Auth** — JWT register/login (bcrypt-hashed passwords)
- **Resume Builder** — Personal Info, Experience, Education, Projects, Skills,
  Languages, Certificates, Awards, Interests, Social Links, References
- **4 Templates** — Modern, Professional, Creative, Minimal — with accent
  color picker, all responsive
- **AI Rewrite** — Rewrite / Fix Grammar / Shorten / Expand / Make Professional,
  applied per text field. Uses OpenAI if `OPENAI_API_KEY` is set on the
  backend; otherwise falls back to a built-in rule-based rewriter so the
  feature works with zero configuration.
- **AI Translate** endpoint (same OpenAI-or-fallback pattern)
- **Cover Letter Generator** — tailored to a pasted job description, editable,
  copyable
- **Resume Score** — rule-based check on length, sections, achievements,
  numbers, action verbs, formatting, and keyword variety, with suggestions
- **ATS Checker** — compares your resume against a pasted job description,
  returns match %, missing keywords, and formatting issues
- **PDF Export** — client-side, via html2canvas + jsPDF, A4-proportioned
- **Sharing** — unique public link per resume (`/r/:slug`), with
  private / public / password-protected visibility
- **Dashboard** — recent resumes, resume count, avg score, downloads, views
- **Dark mode**, autosave (debounced), duplicate/delete resumes

## What's stubbed / not included (roadmap)

To keep this a buildable, runnable MVP rather than a multi-week enterprise
build, the following from the original spec are **not** implemented yet:
Stripe billing/subscriptions, Cloudinary photo uploads, admin dashboard,
GitHub/LinkedIn/Behance/Dribbble OAuth import, voice input, PDF/DOCX resume
import, job tracker, interview prep questions, and 3 of the 7 templates
(Developer, Corporate, Academic — the template system is built so adding more
is just a new file in `frontend/src/templates/`).

## Tech Stack

- **Frontend**: React + Vite, Tailwind CSS, Zustand, React Router, jsPDF/html2canvas, lucide-react
- **Backend**: Node.js + Express, MongoDB + Mongoose, JWT + bcrypt
- **AI**: OpenAI API (optional — rule-based fallback included)

(Note: swapped PostgreSQL/Prisma for MongoDB/Mongoose to match your existing
stack and workflow across your other projects.)

## Getting Started

### 1. Backend

```bash
cd backend
cp .env.example .env      # then fill in MONGO_URI, JWT_SECRET, and (optionally) OPENAI_API_KEY
npm install
npm run dev                # or: npm start
```

Runs on `http://localhost:5000`. If you hit MongoDB Atlas SRV/DNS errors
locally, swap the SRV connection string for a direct one in `.env` (same fix
you've used before), and keep the SRV string for production.

### 2. Frontend

```bash
cd frontend
cp .env.example .env       # VITE_API_URL defaults to http://localhost:5000/api
npm install
npm run dev
```

Runs on `http://localhost:5173`.

### 3. Try it out

1. Register an account
2. Click "New Resume" on the dashboard
3. Fill in Personal Info, Experience, etc. — it autosaves as you type
4. Try "AI Tools" on any text field
5. Check your Resume Score, run the ATS Checker, generate a Cover Letter
6. Pick a template/color in Design, then Export PDF
7. Set sharing to Public and share your `/r/:slug` link

## Enabling real AI output

Without `OPENAI_API_KEY`, AI Rewrite/Translate/Cover Letter still work using
a rule-based fallback (so the demo is never broken). To get real LLM output,
add `OPENAI_API_KEY=sk-...` to `backend/.env` and restart the server —
no frontend changes needed.

## Deployment (matches your usual pattern)

- Frontend → Vercel
- Backend → Render or Railway
- Database → MongoDB Atlas
