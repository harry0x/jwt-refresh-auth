<h1 align="center">🔐 JWT Auth API: Access + Refresh Tokens</h1>

<p align="center">
  <strong>A Node.js, Express and MongoDB starter for login with short-lived access tokens and longer-lived refresh tokens.</strong><br/>
  Early stage: the project structure and token helpers are in place, and the auth logic is being built.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white" alt="Express 5" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/JWT-000000?logo=jsonwebtokens&logoColor=white" alt="JWT" />
  <img src="https://img.shields.io/badge/Status-Work%20in%20progress-orange" alt="Work in progress" />
</p>

---

## 💡 The idea

| Token | Lifetime | Used for |
|---|---|---|
| **Access token** | 1 hour | Sent with every request to protected routes |
| **Refresh token** | 1 day | Saved on the user and used to get a new access token without logging in again |

Two different secrets sign the two tokens, so a leaked access token cannot be used to make new ones.

## ✅ Progress

- [x] Express 5 app with CORS (credentials on, for a front end at `localhost:5173`), JSON body parsing and cookies
- [x] MongoDB connection with Mongoose
- [x] `User` model: name, email, password, refresh token and timestamps
- [x] Token helpers: `generateAccessToken` (1h) and `generateRefreshToken` (1d)
- [x] Layered structure: routes → controllers → services
- [ ] Register: check for an existing email, hash the password with bcrypt, save the user
- [ ] Login: check the password, issue both tokens, store the refresh token and set it as an httpOnly cookie
- [ ] `POST /api/auth/refresh` to rotate tokens
- [ ] Logout that clears the refresh token
- [ ] Auth middleware for protected routes

## 📡 Planned API

| Method | Endpoint | What it does |
|---|---|---|
| `POST` | `/api/auth/register` | Create an account |
| `POST` | `/api/auth/login` | Login and get access + refresh tokens |
| `POST` | `/api/auth/refresh` | New access token from the refresh token |
| `POST` | `/api/auth/logout` | Logout and clear the refresh token |

## 🛠 Tech Stack

| Part | Used |
|---|---|
| Runtime | Node.js |
| Framework | Express 5 |
| Database | MongoDB + Mongoose 9 |
| Auth | jsonwebtoken, bcrypt, cookie-parser |
| Config | dotenv, cors |

## 📁 Project Structure

```
backend/
├── server.js                  # Loads env, connects DB, starts the server
└── src/
    ├── app.js                 # Express app, middlewares, routes
    ├── config/db.js           # MongoDB connection
    ├── routes/auth.routes.js
    ├── controllers/auth.controller.js
    ├── services/auth.service.js
    ├── middleware/auth.middleware.js
    ├── models/user.model.js
    └── utils/genrateToken.js  # Access and refresh token helpers
```

## 🚀 Run Locally

**Requirements:** Node.js 18+ and MongoDB.

```bash
cd backend
npm install
node server.js
```

Create `backend/.env`:

| Variable | What it is |
|---|---|
| `PORT` | Server port |
| `MONGO_URI` | MongoDB connection string |
| `JWT_ACCESS_SECRET` | Secret for access tokens |
| `JWT_REFRESH_SECRET` | Secret for refresh tokens |

## 👤 Developer

**Hari Krishan** ([@harry0x](https://github.com/harry0x)), Full-Stack Developer
