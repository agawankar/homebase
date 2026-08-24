# Homebase

A household hub for managing shared expenses, income, family budgets, and todos — with a dashboard for spending insights and a calendar view.

- **Spendly** — expense/income tracking, categories, family-shared expenses, insights dashboard
- **Todo** — a simple task manager with priorities, due dates, and status

## Stack

- **Frontend:** React 19 + Vite, MUI, Redux Toolkit, React Router
- **Backend:** Node.js + Express, Prisma ORM
- **Database:** PostgreSQL

## Prerequisites

- Node.js 20+
- PostgreSQL 16+ (running locally), **or** Docker + Docker Compose if you'd rather not install Postgres yourself

## Option A: Run everything with Docker Compose

This builds and runs the database, backend, and frontend (served behind nginx, which proxies `/api` to the backend) in one go.

```bash
docker compose up --build
```

- App: http://localhost:5173
- The Postgres data persists in a named volume (`db_data`) between restarts.

Override defaults via environment variables if needed (see `docker-compose.yml`): `POSTGRES_PASSWORD`, `JWT_SECRET`.

## Option B: Run locally for development

### 1. Database

Create a Postgres database (matching whatever you put in `DATABASE_URL` below):

```bash
createdb homebase
```

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env   # then edit DATABASE_URL / JWT_SECRET if needed
npx prisma migrate deploy
npm run dev
```

Backend runs on http://localhost:5001 by default (`PORT` env var to change it).

Required `backend/.env` variables:

```
DATABASE_URL="postgresql://postgres:<password>@localhost:5432/homebase"
JWT_SECRET="<any-secret-string>"
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on http://localhost:5173 (Vite default) and talks to the backend at `http://localhost:5001/api` (see `VITE_API_BASE_URL` in `frontend/src/services/api.js` — override it in a `.env` file if your backend runs elsewhere).

## Useful scripts

| Location | Command | What it does |
|---|---|---|
| `backend` | `npm run dev` | Start the API with nodemon (auto-restart) |
| `backend` | `npm start` | Start the API |
| `backend` | `npx prisma studio` | Browse/edit the database in a GUI |
| `backend` | `npx prisma migrate dev` | Create and apply a new migration in dev |
| `frontend` | `npm run dev` | Start the Vite dev server |
| `frontend` | `npm run build` | Production build |
| `frontend` | `npm run lint` | Lint the frontend |
