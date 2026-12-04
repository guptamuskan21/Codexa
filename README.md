# Codexa — AI Code Translator, Compiler & Debugger

**Write. Translate. Execute. Debug.**

Codexa is an AI-powered online coding platform that brings code translation, program execution, and AI-assisted debugging into one browser-based workspace. It helps developers write code, convert it between programming languages, execute programs, and understand and fix coding errors.

🌐 **Live Demo:** [Launch Codexa — Online Compiler](https://codexa-virid.vercel.app/)

---


---

## Screenshots

### 1. Codexa Homepage
![Codexa Homepage](screenshots/homepage.png)

### 2. AI Code Translator
![Code Translator](screenshots/translator.png)

### 3. Online Code Execution
![Code Execution](screenshots/execution.png)

### 4. AI Code Debugger
![AI Debugger](screenshots/debugger.png)

---

## Features

- **AI Code Translation:** Translate code between supported programming languages using Google Gemini AI.
- **Online Code Compiler:** Write and execute programs directly in your browser.
- **AI Code Debugger:** Analyze code errors, understand potential issues, and generate corrected code.
- **Interactive Code Editor:** Write and edit code using CodeMirror 6.
- **Execution Results:** View program output and execution status.
- **Multiple Language Support:** Work with Python, Java, C, C++, and JavaScript.
- **Browser-Based Platform:** Access coding tools without installing a local compiler.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Build Tool | Vite |
| Code Editor | CodeMirror 6 |
| Backend | Python, Django, Django REST Framework |
| AI Integration | Google Gemini API |
| Code Execution | Judge0 CE API |
| Database | Neon PostgreSQL |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |

## System Architecture

Codexa uses a frontend-backend architecture. The frontend communicates with the Django REST API, which processes requests and integrates with external AI and code execution services.

```text
                  USER
                    |
                    v
             REACT + VITE
                FRONTEND
                    |
                    v
              DJANGO REST
                 BACKEND
                    |
          +---------+---------+
          |         |         |
          v         v         v
       GEMINI    JUDGE0     NEON
        API       CE       POSTGRESQL
          |         |         |
          v         v         v
      AI Code    Program   Database
     Translation Execution Connectivity
     & Debugging
```

## Project Structure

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

## Supported Programming Languages

Codexa supports the following programming languages:

- Python
- Java
- C
- C++
- JavaScript

Translation and execution availability depends on the selected source language, target language, and execution service.

## Getting Started

Follow these instructions to run Codexa locally.

### Prerequisites

Install the following before starting:

- Python 3.12 or later
- Node.js and npm
- Git
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/guptamuskan21/Codexa.git
cd Codexa
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
venv\Scripts\activate
```

Install the required dependencies:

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
```

If using PostgreSQL, configure your database connection:

```env
DATABASE_URL=your_database_connection_url
```

Run database migrations:

```bash
python manage.py migrate
```

Start the Django development server:

```bash
python manage.py runserver
```

Backend server:

```text
http://127.0.0.1:8000/
```

### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd Codexa/frontend
```

Install frontend dependencies:

```bash
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

Start the frontend development server:

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173/
```

## API Endpoints

The backend exposes the following REST API endpoints:

| Endpoint | Method | Description |
|---|---|---|
| `/api/health/` | GET | Check backend and database health |
| `/api/translate/` | POST | Translate code using AI |
| `/api/execute/` | POST | Execute submitted code |
| `/api/debug/` | POST | Analyze and debug code using AI |

## Environment Variables

The following environment variables are used to configure the application.

| Variable | Description |
|---|---|
| `DJANGO_SECRET_KEY` | Django application secret key |
| `DJANGO_DEBUG` | Enables or disables debug mode |
| `DJANGO_ALLOWED_HOSTS` | Allowed backend hostnames |
| `DATABASE_URL` | PostgreSQL database connection URL |
| `GEMINI_API_KEY` | Google Gemini API key |
| `GEMINI_MODEL` | Configured Gemini model |
| `JUDGE0_URL` | Judge0 execution API URL |
| `VITE_API_URL` | Backend API base URL for the frontend |

**Security note:** Never commit `.env` files, API keys, database credentials, or Django secret keys to GitHub. Configure production credentials through your deployment platform's environment settings.

## Deployment

Codexa is deployed using the following services:

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | Neon PostgreSQL |
| AI Integration | Google Gemini API |
| Code Execution | Judge0 CE |

## Future Improvements

Potential enhancements for future versions include:

- User authentication and personalized coding workspaces.
- Saving and managing code snippets.
- Additional programming language support.
- Code optimization and explanation features.
- Improved debugging suggestions.
- Execution history and saved results.

## Author

**Muskan**

GitHub: [@guptamuskan21](https://github.com/guptamuskan21)

---

If you find this project interesting, consider giving the repository a ⭐.

**GitHub Repository:** [Codexa](https://github.com/guptamuskan21/Codexa)