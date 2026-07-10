# EquityInsight Engine

An AI-powered Investment Research Agent that analyzes companies and generates structured investment reports using Google's Gemini AI. The application evaluates business fundamentals, highlights strengths and risks, calculates an investment score and confidence level, and provides an AI-driven investment recommendation.

---

## Features

- AI-powered company research
- Company overview generation
- Business model analysis
- Investment score (0–100)
- Confidence score
- Investment recommendation (INVEST / PASS)
- Key strengths identification
- Risk factor analysis
- Company comparison mode
- Search history
- Responsive modern dashboard

---

## Tech Stack

### Frontend
- Next.js 16
- React
- TypeScript
- Tailwind CSS

### AI
- Google Gemini 2.5 Flash

### Backend
- Next.js API Routes

### State Management
- React Hooks

---

## Project Structure

```
app/
│
├── api/
│   └── analyze/
│
├── page.tsx
├── layout.tsx
└── globals.css

components/
│
├── CompanyForm.tsx
├── Header.tsx
├── Footer.tsx
├── Loading.tsx
└── ReportCard.tsx

public/

README.md
PROJECT_PLAN.md
package.json
```

---

## Installation

Clone the repository

```bash
git clone <repository-url>
```

Install dependencies

```bash
npm install
```

Create an environment file

```
.env.local
```

Add your Gemini API Key

```env
GEMINI_API_KEY=YOUR_API_KEY
```

Run the development server

```bash
npm run dev
```

Open

```
http://localhost:3000
```

---

## Build

Create a production build

```bash
npm run build
```

Run production

```bash
npm start
```

---

## How It Works

1. Enter a company name.
2. The request is sent to the backend API.
3. Gemini AI analyzes the company.
4. The response is converted into structured JSON.
5. The dashboard displays:
   - Company Overview
   - Business Model
   - Strengths
   - Risks
   - Investment Score
   - Confidence
   - Recommendation

---

## Sample Output

```
Company: Tesla

Industry:
Automotive

Investment Score:
87/100

Confidence:
92%

Recommendation:
INVEST

Strengths
- Strong global brand
- Leadership in EV market
- AI and autonomous driving capabilities

Risks
- High valuation
- Increasing competition
- Regulatory uncertainty
```

---

## Screenshots

Add screenshots of:

- Home Dashboard
- Company Analysis
- Company Comparison
- Search History

---

## Future Enhancements

- Financial ratio analysis
- Stock price integration
- Interactive charts
- PDF report export
- Multi-company benchmarking
- Historical analysis
- Real-time market data

---

## Disclaimer

This application is intended for educational and demonstration purposes only. The generated investment recommendations are AI-generated insights and should not be considered financial advice.

---

## Author

**Bhuvana Gundepalli**

B.Tech Computer Science and Engineering

Cloud Computing Specialization

AI Investment Research Agent Internship Assignment