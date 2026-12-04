# Codexa — AI-Powered Code Translator & Compiler

**Codexa** is a web-based coding platform that combines multi-language code translation, online code execution, and AI-powered debugging in one interface.

Write code, translate it into another programming language, execute it online, and identify and fix errors with AI assistance.

## Features

- **Code Translation:** Translate code between C, C++, Python, Java, and JavaScript.
- **Online Compiler:** Execute code online and view execution results.
- **AI Debugger:** Analyze programming errors, explain the cause, and generate corrected code.
- **Apply Fix:** Apply AI-generated corrections directly to the code editor.
- **Code Editor:** Syntax highlighting and language-specific editing using CodeMirror.
- **Responsive Interface:** Access Codexa through desktop and mobile browsers.

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, HTML, CSS |
| Backend | Python, Django, Django REST Framework |
| Database | PostgreSQL (Neon) |
| AI Integration | Google Gemini API |
| Code Execution | Judge0 CE |
| Code Editor | CodeMirror 6 |
| Static File Serving | WhiteNoise |
| Deployment | Vercel, Render |

## Supported Programming Languages

- C
- C++
- Python
- Java
- JavaScript

## Project Architecture

```text
Codexa/
│
├── backend/
│   ├── api/
│   │   ├── gemini_service.py
│   │   ├── judge0_service.py
│   │   ├── urls.py
│   │   └── views.py
│   │
│   ├── config/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   │
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── App.css
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Getting Started

### Prerequisites

Install the following:

- Python 3.12 or later
- Node.js and npm
- Git
- Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/guptamuskan21/Codexa.git
cd Codexa
```

### 2. Backend Setup

Navigate to the backend:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the `backend` directory:

```env
DJANGO_SECRET_KEY=your_django_secret_key
DJANGO_DEBUG=True
DJANGO_ALLOWED_HOSTS=127.0.0.1,localhost

GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_configured_gemini_model

JUDGE0_URL=https://ce.judge0.com

# Optional: use Neon PostgreSQL
DATABASE_URL=your_postgresql_connection_string

CORS_ALLOWED_ORIGINS=http://localhost:5173
CSRF_TRUSTED_ORIGINS=http://localhost:5173
```

If `DATABASE_URL` is omitted, the backend uses its SQLite fallback.

Run database migrations:

```bash
python manage.py migrate
```

Start the backend:

```bash
python manage.py runserver
```

Backend runs at:

`http://127.0.0.1:8000/`

### 3. Frontend Setup

Open a second terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173/`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health/` | Backend health check |
| POST | `/api/translate/` | Translate source code |
| POST | `/api/execute/` | Execute submitted code |
| POST | `/api/debug/` | Analyze and debug code using AI |

## Environment Variables

Never commit your `.env` file or expose API keys and database credentials publicly.

Keep the following values configured through environment variables:

- `DJANGO_SECRET_KEY`
- `DJANGO_DEBUG`
- `DJANGO_ALLOWED_HOSTS`
- `GEMINI_API_KEY`
- `GEMINI_MODEL`
- `JUDGE0_URL`
- `DATABASE_URL`
- `CORS_ALLOWED_ORIGINS`
- `CSRF_TRUSTED_ORIGINS`

## Deployment

The planned production deployment architecture is:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** Neon PostgreSQL

Production environment variables must be configured in the respective hosting platforms.

## Future Improvements

- User authentication and accounts
- Save and manage code snippets
- More programming language support
- Code execution history
- Improved AI debugging and code suggestions

## Author

**Muskan**

GitHub: [@guptamuskan21](https://github.com/guptamuskan21)

---

*Codexa — Write. Translate. Execute. Debug.*