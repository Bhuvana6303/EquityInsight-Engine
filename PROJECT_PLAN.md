# PROJECT PLAN

# EquityInsight Engine
### AI-Powered Investment Research Agent

---

# 1. Project Overview

EquityInsight Engine is an AI-powered investment research platform that enables users to analyze companies using Generative AI. The application accepts a company name as input and generates a structured investment report containing the company's overview, business model, strengths, risks, investment score, confidence level, and an AI-driven investment recommendation.

The project is designed to simplify the investment research process by providing comprehensive insights through a clean and interactive web interface.

---

# 2. Problem Statement

Investors often spend significant time gathering company information from multiple websites before making investment decisions. This process can be time-consuming and inconsistent.

The objective of this project is to streamline investment research by leveraging Generative AI to produce structured company reports from a single company search.

---

# 3. Objectives

The primary objectives of this project are:

- Build an AI-powered investment research platform.
- Generate company overviews using Google Gemini AI.
- Analyze business fundamentals.
- Identify company strengths and potential risks.
- Calculate an AI-based investment score.
- Estimate confidence level.
- Recommend whether to INVEST or PASS.
- Support side-by-side company comparison.
- Provide a modern and responsive dashboard.

---

# 4. Scope

The application currently supports:

- AI-powered company analysis
- Business overview generation
- Business model analysis
- Strength identification
- Risk assessment
- Investment scoring
- Confidence scoring
- Investment recommendation
- Company comparison
- Search history
- Responsive user interface

---

# 5. Technology Stack

## Frontend

- Next.js 16
- React
- TypeScript
- Tailwind CSS

## Backend

- Next.js API Routes

## Artificial Intelligence

- Google Gemini 2.5 Flash

## Development Tools

- Visual Studio Code
- Git
- GitHub
- npm

---

# 6. System Architecture

```
                User

                  │

                  ▼

      Next.js Frontend (React UI)

                  │

                  ▼

       API Route (/api/analyze)

                  │

                  ▼

      Google Gemini 2.5 Flash AI

                  │

                  ▼

        Structured JSON Response

                  │

                  ▼

      Investment Research Dashboard
```

---

# 7. Workflow

### Step 1

The user enters a company name.

↓

### Step 2

The frontend validates the input.

↓

### Step 3

A request is sent to the backend API.

↓

### Step 4

The backend sends a structured prompt to Google Gemini AI.

↓

### Step 5

Gemini generates a structured investment report.

↓

### Step 6

The response is converted into JSON.

↓

### Step 7

The dashboard displays:

- Company Overview
- Business Model
- Strengths
- Risks
- Investment Score
- Confidence
- Recommendation

---

# 8. Features

## Company Analysis

Generate detailed investment reports for individual companies.

---

## Company Comparison

Compare two companies side-by-side.

---

## AI Investment Recommendation

Receive an AI-generated recommendation:

- INVEST
- PASS

---

## Investment Score

Displays an AI-generated investment score ranging from 0–100.

---

## Confidence Score

Indicates the confidence level of the AI-generated recommendation.

---

## Business Analysis

Provides:

- Company overview
- Business model
- Strengths
- Risks

---

## Search History

Stores previously analyzed companies for quick access.

---

## Responsive Dashboard

Optimized for desktop and mobile devices.

---

# 9. Folder Structure

```
EquityInsightEngine/

│

├── app/

│   ├── api/

│   │   └── analyze/

│   ├── globals.css

│   ├── layout.tsx

│   └── page.tsx

│

├── components/

│   ├── CompanyForm.tsx

│   ├── Footer.tsx

│   ├── Header.tsx

│   ├── Loading.tsx

│   └── ReportCard.tsx

│

├── public/

│

├── package.json

├── tsconfig.json

├── README.md

└── PROJECT_PLAN.md
```

---

# 10. Challenges Faced

During development, several challenges were encountered:

- Designing a responsive dashboard.
- Structuring AI responses into valid JSON.
- Handling invalid or incomplete AI responses.
- Managing API errors gracefully.
- Maintaining a consistent user interface.
- Optimizing component reusability.
- Integrating AI-generated content with frontend components.

---

# 11. Future Enhancements

Future improvements may include:

- Live stock price integration
- Financial ratio analysis
- Interactive charts
- PDF report generation
- Portfolio management
- News sentiment analysis
- Historical company performance
- Multi-company benchmarking
- User authentication
- Cloud deployment

---

# 12. Testing

The application was tested for:

- Valid company searches
- Invalid company names
- API error handling
- Empty input validation
- Responsive layout
- Loading states
- Company comparison
- Search history functionality

---

# 13. Expected Outcome

The application enables users to quickly generate structured investment reports using Artificial Intelligence, reducing the effort required to research companies while presenting information in an organized and easy-to-understand format.

---

# 14. Conclusion

EquityInsight Engine demonstrates the practical application of Generative AI in investment research. By combining Next.js, TypeScript, Tailwind CSS, and Google Gemini AI, the project delivers an intuitive platform capable of generating structured company analyses and investment recommendations.

The project showcases modern full-stack development practices, AI integration, responsive user interface design, and clean component-based architecture, making it suitable as an academic project and internship assignment.

---

# Author

**Bhuvana Gundepalli**

Bachelor of Technology (Computer Science and Engineering)

Cloud Computing Specialization

AI Investment Research Agent Internship Assignment