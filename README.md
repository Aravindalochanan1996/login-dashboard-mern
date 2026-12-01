# login-dashboard-mern

MERN app with register, login (JWT) and a protected dashboard.

- **Server:** Express, MongoDB (Mongoose), bcrypt, JWT
- **Client:** React 18 + Vite, React Router, Axios

## Setup

Need Node 18+ and MongoDB (local or Atlas).

```bash
# server
cd server
cp .env.example .env   # set MONGO_URI and JWT_SECRET
npm install
npm run dev            # http://localhost:5000

# client (new terminal)
cd client
npm install
npm run dev            # http://localhost:5173
```

The Vite dev server proxies `/api` to port 5000.

## API

| Method | Route                 | Auth | Description          |
|--------|-----------------------|------|----------------------|
| POST   | /api/auth/register    | No   | Create account       |
| POST   | /api/auth/login       | No   | Login, returns token |
| GET    | /api/auth/me          | Yes  | Current user         |
| GET    | /api/dashboard/stats  | Yes  | Dashboard stats      |

Auth header: `Authorization: Bearer <token>`
