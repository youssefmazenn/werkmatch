# WerkMatch

WerkMatch is an AI-powered job search agent designed specifically for working students (Werkstudenten) in Germany. It focuses on constraint-aware matching (schedule, location, learning goals) and provides explainable recommendations.

![WerkMatch Banner](apps/web/public/globe.svg)

## 🚀 Key Features

*   **AI Agent Onboarding**: Conversational interface to extract profile, availability, and preferences.
*   **CV Analysis**: Automatically parses PDF CVs to extract skills and experience.
*   **Constraint-Aware Matching**: Filters jobs based on hard constraints like availability (days/hours), location radius, and remote preference.
*   **Explainable Recommendations**: AI explores *why* a job matches your profile (e.g., "Fits your Monday/Wednesday schedule" or "Great for learning AWS").
*   **Application Tracking**: Dashboard to manage saved jobs and application statuses.

## 🛠 Tech Stack

### Frontend (`apps/web`)
*   **Framework**: Next.js 14+ (App Router)
*   **Styling**: TailwindCSS + Shadcn/UI (Radix Primitives)
*   **Icons**: Lucide React

### Backend (`apps/api`)
*   **Framework**: FastAPI (Python 3.11+)
*   **Database**: Supabase (Postgres)
*   **Auth**: Supabase Auth
*   **AI/LLM**: Google Gemini API
*   **PDF Parsing**: `pypdf`

### Shared (`packages/shared`)
*   TypeScript types and Zod schemas shared between frontend and other services.

## 📂 Project Structure

```bash
.
├── apps
│   ├── api          # FastAPI Backend
│   └── web          # Next.js Frontend
├── packages
│   └── shared       # Shared Types/Schemas
└── README.md
```

## ⚡️ Getting Started

### Prerequisites
*   Node.js 18+
*   Python 3.11+
*   Supabase Account
*   Google Gemini API Key

### Backend Setup

1.  Navigate to the API directory:
    ```bash
    cd apps/api
    ```
2.  Create and activate a virtual environment:
    ```bash
    python3 -m venv venv
    source venv/bin/activate
    ```
3.  Install dependencies:
    ```bash
    pip install -r requirements.txt
    ```
4.  Configure Environment:
    *   Copy `.env.example` to `.env`
    *   Add your `SUPABASE_URL`, `SUPABASE_KEY`, and `GEMINI_API_KEY`.
5.  Run the server:
    ```bash
    uvicorn main:app --reload
    ```
    API will be available at `http://localhost:8000`.

### Frontend Setup

1.  Navigate to the Web directory:
    ```bash
    cd apps/web
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Run the development server:
    ```bash
    npm run dev
    ```
    App will be available at `http://localhost:3000`.

## 🛡 Database Setup

1.  Log in to your Supabase project.
2.  Open the SQL Editor.
3.  Run the contents of `apps/api/db/schema.sql` to create tables and set up Row Level Security (RLS).
