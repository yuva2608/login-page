# Login App

A simple login flow using React, Axios and Express, with routes, middleware, CORS and JWT.

## Features
- Login with an Axios POST request
- Correct login opens `/dashboard`
- Wrong email or password opens `/login-failed`
- Dashboard data is protected by a token check
- Logout

## Folder structure
```
login-app/
├── backend/
│   ├── server.js            # Express app, CORS, port
│   ├── routes/auth.js       # Login and dashboard routes
│   └── middleware/auth.js   # Input validation and token check
└── frontend/
    └── src/App.jsx          # Login, Dashboard and Login Failed pages
```

## Requirements
A current LTS version of Node.js, with npm.

## Setup

### Backend
```bash
cd backend
npm init -y
npm install express cors jsonwebtoken
node server.js
```
Runs on `http://localhost:5000`.

### Frontend
Run these from the `login-app` folder, in a second terminal. Keep a copy of `frontend/src/App.jsx` first, then create the Vite project. If Vite asks about the existing folder, choose the option that keeps the files.

```bash
npm create vite@latest frontend -- --template react
cd frontend
npm install
npm install axios react-router-dom
```
Make sure `src/App.jsx` contains the login code (restore your copy if Vite replaced it), then start the app:
```bash
npm run dev
```
Opens on `http://localhost:5173`.

## Demo login
| Email | Password |
|---|---|
| admin@test.com | 123456 |

## API

| Method | URL | Input | Success | Errors |
|---|---|---|---|---|
| POST | `/api/login` | JSON `{ "email", "password" }` | `{ "token" }` | 400 missing field, 401 wrong login |
| GET | `/api/dashboard` | Header `Authorization: Bearer <token>` | `{ "message" }` | 401 invalid or expired token |

The token expires after 1 hour.

## Changing ports
- Backend: `PORT` in `server.js`, and `API` in `App.jsx`
- Frontend: update the CORS `origin` in `server.js`

## Before real use
This is a learning demo.
- Replace the hardcoded user with a database and hash passwords with bcrypt.
- Set a strong `JWT_SECRET` environment variable and remove the fallback value.
- Use HTTPS, and limit repeated login attempts.
- Consider an HttpOnly cookie instead of `localStorage` for the token.