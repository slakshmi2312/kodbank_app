# Kodbank

A simple banking app with user registration, JWT-based login (cookie), and balance check with a celebratory UI.

## Features

- **Register**: uid, uname, password, email, phone, role (customer only). New users get an initial balance of ₹1,00,000.
- **Login**: Username/password validation; JWT issued (username as subject, role as claim), stored in `UserToken` table and sent as httpOnly cookie.
- **Dashboard**: Check Balance button; request sends JWT cookie; backend verifies token, fetches balance from `KodUser`, returns balance. Client shows balance with confetti animation.

## Tech Stack

- **Backend**: Node.js, Express, **Aiven MySQL** (mysql2), JWT (HS256), bcryptjs, cookie-parser, cors
- **Frontend**: React 18, Vite, React Router, canvas-confetti

## Setup

```bash
# From project root
npm run install:all
```

## Run

**Use one command from the project root** so both backend and frontend start (otherwise you'll see "Network error" when registering/logging in):

```bash
# Backend on http://localhost:5000, frontend on http://localhost:5173 (proxies /api to backend)
npm run dev
```

Or run separately:

```bash
npm run server   # backend only
npm run client   # frontend only (ensure backend is running for API)
```

## API

- `POST /api/auth/register` — body: `{ uid, uname, password, email, phone, role?: "customer" }`
- `POST /api/auth/login` — body: `{ uname, password }` — sets `kodbank_token` cookie on success
- `GET /api/balance` — requires cookie; returns `{ success, balance }`

## Environment

Create a `.env` file in the project root (see `.env.example`). Get values from **Aiven Console** → your MySQL service → **Connection information**.

- `MYSQL_HOST` — Aiven MySQL host (e.g. `your-service.aivencloud.com`)
- `MYSQL_PORT` — usually shown in Aiven (e.g. 12345 or 3306)
- `MYSQL_USER` — e.g. `avnadmin`
- `MYSQL_PASSWORD` — password from Aiven
- `MYSQL_DATABASE` — database name (e.g. `defaultdb`)
- `PORT` — server port (default 5000)
- `JWT_SECRET` — set in production for a stable signing key
- `NODE_ENV=production` — serves client build and uses secure cookie options

**.env** is in `.gitignore` — do not commit it; use `.env.example` as a template.
