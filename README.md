# login-dashboard-mern

A MERN app with sign-up, JWT login and a protected dashboard that shows user stats.

- **Server:** Node.js, Express, MongoDB (Mongoose), bcryptjs, jsonwebtoken
- **Client:** React 18, Vite, React Router, Axios

## Features

- Sign up and log in with email and password. Passwords are hashed with bcrypt.
- A JWT is issued on login and is valid for 7 days. The client keeps it in `localStorage` and sends it on every API call.
- Protected routes on both the client (`ProtectedRoute`) and the server (`protect` middleware).
- The dashboard shows total users, new and active users for the last 7 days, and the 5 newest sign-ups.

## Project structure

```
login-dashboard-mern/
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── api.js          # Axios instance, adds the Bearer token
│   │   ├── App.jsx         # Routes: /login, /register, /dashboard
│   │   ├── components/ProtectedRoute.jsx
│   │   ├── context/AuthContext.jsx
│   │   └── pages/          # Login, Register, Dashboard
│   └── vite.config.js      # Dev proxy: /api -> http://localhost:5000
└── server/                 # Express API
    ├── .env.example
    └── src/
        ├── index.js        # App setup and MongoDB connection
        ├── middleware/auth.js
        ├── models/User.js
        └── routes/         # auth.js, dashboard.js
```

## Getting started

### Prerequisites

- Node.js 18 or later
- MongoDB, either local or a MongoDB Atlas cluster

### 1. Server

```bash
cd server
cp .env.example .env    # then edit the values
npm install
npm run dev             # http://localhost:5000
```

### 2. Client (in a second terminal)

```bash
cd client
npm install
npm run dev             # http://localhost:5173
```

Open http://localhost:5173. In development, Vite forwards `/api` requests to the server on port 5000.

## Environment variables

**`server/.env`**

| Variable     | Example                                     | Purpose                         |
|--------------|---------------------------------------------|---------------------------------|
| `PORT`       | `5000`                                      | Port the API listens on         |
| `MONGO_URI`  | `mongodb://127.0.0.1:27017/login_dashboard` | MongoDB connection string       |
| `JWT_SECRET` | a long random string                        | Key used to sign tokens         |
| `CLIENT_URL` | `http://localhost:5173`                     | Origin allowed by CORS          |

**`client/.env`** (optional)

| Variable       | Default | Purpose                                         |
|----------------|---------|-------------------------------------------------|
| `VITE_API_URL` | `/api`  | API base URL, e.g. when the API is on another host |

> Set your own `JWT_SECRET`. Never commit `.env`.

## API

Protected routes need the header `Authorization: Bearer <token>`.

| Method | Route                  | Auth | Body                        | Response                                                   |
|--------|------------------------|------|-----------------------------|------------------------------------------------------------|
| GET    | `/api/health`          | No   | none                        | `{ ok: true }`                                             |
| POST   | `/api/auth/register`   | No   | `{ name, email, password }` | `{ token, user }`                                          |
| POST   | `/api/auth/login`      | No   | `{ email, password }`       | `{ token, user }`                                          |
| GET    | `/api/auth/me`         | Yes  | none                        | `{ user }`                                                 |
| GET    | `/api/dashboard/stats` | Yes  | none                        | `{ totalUsers, newThisWeek, activeThisWeek, recentUsers }` |

Validation and errors:

- Register needs all three fields and a password of at least 6 characters. It returns `400` if not, and `409` if the email is already taken.
- Login returns `401` for a wrong email or password.
- A missing, invalid or expired token returns `401`.

## Scripts

| Location  | Command           | What it does                            |
|-----------|-------------------|-----------------------------------------|
| `server/` | `npm run dev`     | Starts the API with `node --watch`      |
| `server/` | `npm start`       | Starts the API                          |
| `client/` | `npm run dev`     | Starts the Vite dev server              |
| `client/` | `npm run build`   | Builds for production into `client/dist`|
| `client/` | `npm run preview` | Serves the production build locally     |
