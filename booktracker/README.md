# 📚 BookTracker — Full-Stack Book Tracking Application

A production-ready book tracker with a **FastAPI backend**, **PostgreSQL database**, **React frontend**, and a **Typer CLI** — all communicating through a clean REST API with JWT authentication.

---

## Project Structure

```
booktracker/
├── backend/
│   ├── app/
│   │   ├── main.py          # FastAPI app + lifespan + CORS
│   │   ├── config.py        # Pydantic settings from env
│   │   ├── database.py      # Async SQLAlchemy engine + session
│   │   ├── models.py        # User + Book ORM models
│   │   ├── schemas.py       # Pydantic request/response schemas
│   │   ├── auth.py          # bcrypt + JWT helpers
│   │   ├── dependencies.py  # get_current_user dependency
│   │   ├── crud.py          # All DB operations (async)
│   │   └── routes/
│   │       ├── auth.py      # POST /auth/signup, /auth/login
│   │       └── books.py     # CRUD + search + filter
│   ├── requirements.txt
│   ├── render.yaml
│   └── .env.example
├── cli/
│   ├── main.py              # Typer CLI (calls API via httpx)
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── index.css
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── services/
│   │   │   └── api.js       # Axios instance + interceptors
│   │   ├── hooks/
│   │   │   └── useBooks.js
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── BookCard.jsx
│   │   │   ├── BookModal.jsx
│   │   │   ├── ConfirmDialog.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── StarRating.jsx
│   │   │   ├── StatusBadge.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   └── pages/
│   │       ├── LoginPage.jsx
│   │       ├── SignupPage.jsx
│   │       └── DashboardPage.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vercel.json
│   └── .env.example
├── .gitignore
└── README.md
```

---

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/signup` | No | Register new user |
| POST | `/auth/login` | No | Login, returns JWT |
| GET | `/books` | Yes | List user's books |
| POST | `/books` | Yes | Add a book |
| PUT | `/books/{id}` | Yes | Update a book |
| DELETE | `/books/{id}` | Yes | Delete a book |
| GET | `/books/search?q=` | Yes | Search by title/author |
| GET | `/books/filter?status=` | Yes | Filter by status |

**Book statuses:** `reading` · `completed` · `wishlist`

---

## Local Development Setup

### Prerequisites

- Python 3.11+
- Node.js 18+
- PostgreSQL 14+ running locally

---

### 1. Clone the repository

```bash
git clone https://github.com/youruser/booktracker.git
cd booktracker
```

---

### 2. Backend Setup

```bash
cd backend

# Create and activate virtual environment
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
```

Edit `backend/.env`:

```env
DATABASE_URL=postgresql+asyncpg://postgres:yourpassword@localhost:5432/booktracker
SECRET_KEY=change-this-to-a-long-random-string
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=10080
```

Create the database in PostgreSQL:

```bash
psql -U postgres -c "CREATE DATABASE booktracker;"
```

Start the backend (tables are auto-created on startup):

```bash
uvicorn app.main:app --reload --port 8000
```

- API: http://localhost:8000
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

---

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
```

Edit `frontend/.env`:

```env
VITE_API_URL=http://localhost:8000
```

Start the dev server:

```bash
npm run dev
```

App runs at: http://localhost:5173

---

### 4. CLI Setup

```bash
cd cli

# Create and activate virtual environment
python -m venv .venv
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

Make it executable (optional):

```bash
chmod +x main.py
```

Run CLI commands:

```bash
# Set API base URL (defaults to http://localhost:8000)
python main.py config http://localhost:8000

# Register an account
python main.py signup

# Login (stores token at ~/.booktracker_config.json)
python main.py login

# Add a book
python main.py add

# List all books
python main.py list

# Search books
python main.py search "tolkien"

# Filter by status
python main.py filter reading

# Update a book
python main.py update 3 --status completed --rating 5

# Delete a book
python main.py delete 3 --yes
```

---

## Deployment

### Backend → Render

1. Push the repo to GitHub.

2. Go to [render.com](https://render.com) → **New** → **Web Service**.

3. Connect your GitHub repo and set the **Root Directory** to `backend`.

4. Configure:
   - **Runtime:** Python 3
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`

5. Add environment variables under **Environment**:
   ```
   DATABASE_URL   = (your Render PostgreSQL internal URL, see step 6)
   SECRET_KEY     = (generate a random 64-char string)
   ALGORITHM      = HS256
   ACCESS_TOKEN_EXPIRE_MINUTES = 10080
   ```

6. **Create a PostgreSQL database on Render:**
   - Go to **New** → **PostgreSQL**
   - After it's created, copy the **Internal Database URL**
   - Paste it as `DATABASE_URL` in your web service environment variables
   - **Important:** Change the scheme from `postgresql://` to `postgresql+asyncpg://`

7. Click **Deploy**. Tables are auto-created on first startup.

8. Note your backend URL: `https://booktracker-api.onrender.com`

---

### Frontend → Vercel

1. Go to [vercel.com](https://vercel.com) → **New Project**.

2. Import your GitHub repo. Set **Root Directory** to `frontend`.

3. Vercel auto-detects Vite. Add an environment variable:
   ```
   VITE_API_URL = https://booktracker-api.onrender.com
   ```

4. Click **Deploy**.

5. Your app is live at: `https://booktracker-xyz.vercel.app`

---

### CLI → Point to Production

```bash
python main.py config https://booktracker-api.onrender.com
python main.py login
```

---

## Environment Variables Reference

### Backend

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL async URL | Required |
| `SECRET_KEY` | JWT signing secret | Required |
| `ALGORITHM` | JWT algorithm | `HS256` |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | Token TTL | `10080` (7 days) |

### Frontend

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | `http://localhost:8000` |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | FastAPI, SQLAlchemy 2 (async), asyncpg |
| Database | PostgreSQL |
| Auth | JWT (python-jose), bcrypt (passlib) |
| CLI | Typer, httpx, Rich |
| Frontend | React 18, Vite, Tailwind CSS |
| HTTP Client | Axios |
| Backend Host | Render |
| Frontend Host | Vercel |

---

## Features

- JWT authentication with protected routes
- Per-user book isolation (users only see their own books)
- Full CRUD on books
- Search by title or author (case-insensitive)
- Filter by reading status
- Star ratings (0–5)
- Reading notes
- Timestamps (`created_at`, `updated_at`)
- Responsive UI with status badges and animations
- CLI with rich table output and local token storage
- Auto table creation on backend startup
- Swagger/OpenAPI docs at `/docs`
