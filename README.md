# Chat-to-AWS-IaC-JWT (Light)

This archive contains a frontend (React + Vite + Tailwind + Router) and backend (Node.js + Express + MySQL + JWT) scaffold for the "Chat to AWS IaC" project.

## Quick start (Windows PowerShell)

### Prerequisites
- Node.js (v18+)
- npm
- MySQL (or XAMPP) running locally

### 1) Extract & env
Extract archive, then:

### 2) Backend
PowerShell:
```
cd chat-to-aws-iac-jwt/backend
npm install
copy .env.example .env
# edit .env: set OPENAI_API_KEY, DB credentials, JWT_SECRET
npm start
```
The backend will create the users table automatically.

### 3) Frontend
```
cd chat-to-aws-iac-jwt/frontend
npm install
npm run dev
```
Open http://localhost:5173

### 4) Usage
- Register at /register, login at /login.
- /chat is protected — you must be logged in. The front-end stores the JWT in localStorage and sends it as Authorization: Bearer <token>.

### Notes
- This package excludes node_modules to keep size small. Run `npm install` in both folders.
- Don’t commit `.env` or API keys to public repos.
