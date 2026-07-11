# EquityInsight Engine

AI-powered Investment Research Agent built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **Google Gemini 2.5 Flash**. The application analyzes companies and generates AI-powered investment research reports, including business insights, strengths, risks, investment scores, confidence levels, and recommendations.

---

## 🚀 Live Demo

**Live Website:**  
https://equity-insight-engine.vercel.app

**GitHub Repository:**  
https://github.com/Bhuvana6303/EquityInsight-Engine

---

## 📌 Features

- AI-powered company analysis
- Company comparison
- Business overview generation
- Business model analysis
- Investment score (0–100)
- Confidence score
- AI recommendation (INVEST / PASS)
- Key strengths identification
- Risk factor analysis
- Search history
- Responsive dashboard

---

## 🛠️ Tech Stack

### Frontend
- Next.js 16
- React
- TypeScript
- Tailwind CSS

### Backend
- Next.js API Routes

### AI
- Google Gemini 2.5 Flash

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Vercel

---

## 📂 Project Structure

```text
app/
│
├── api/
│   └── analyze/
├── globals.css
├── layout.tsx
└── page.tsx

components/
│
├── CompanyForm.tsx
├── Header.tsx
├── Footer.tsx
├── Loading.tsx
└── ReportCard.tsx

README.md
PROJECT_PLAN.md
package.json
```

---

## ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/Bhuvana6303/EquityInsight-Engine.git
```

Install dependencies

```bash
npm install
```

Create an environment file

```text
.env.local
```

Add your Gemini API key

```env
GEMINI_API_KEY=YOUR_API_KEY
```

Run the development server

```bash
npm run dev
```

Open

```text
 http://localhost:3000
```

---

## 🏗️ Production Build

```bash
npm run build
npm start
```

---

## 🔄 How It Works

1. Enter a company name.
2. The frontend sends the request to the backend API.
3. Google Gemini AI analyzes the company.
4. The AI returns structured JSON.
5. The dashboard displays:
   - Company Overview
   - Business Model
   - Strengths
   - Risks
   - Investment Score
   - Confidence Level
   - Investment Recommendation

---

## 📸 Screenshots

> Add screenshots here after uploading them.

### Home Dashboard

*(Insert Screenshot)*

### Company Analysis

*(Insert Screenshot)*

### Company Comparison

*(Insert Screenshot)*

---

## 🚀 Future Enhancements

- Real-time stock market integration
- Financial ratio analysis
- Interactive charts
- PDF report export
- Portfolio tracking
- News sentiment analysis
- Historical performance analysis
- Multi-company benchmarking

---

## ⚠️ Disclaimer

This project is intended for educational and demonstration purposes only. The AI-generated investment recommendations should not be considered financial advice.

---

## 👩‍💻 Author

**Bhuvana Gundepalli**

B.Tech – Computer Science and Engineering

Cloud Computing Specialization

AI Investment Research Agent Internship Assignment
