# Noor Al-Najah Backend API 🌟

## Overview
RESTful API backend for Noor Al-Najah company website. Powers admin CMS and client-facing features like services/projects showcase, careers, blogs, contact forms, and more.

**Tech Stack:**
- Node.js / Express.js
- MongoDB / Mongoose
- JWT Authentication
- Multer for file uploads
- CORS, Morgan logging
- Prettier, Husky for code quality

## Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Git

## Installation
```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and configure:
```
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/noor-alnajah
JWT_SECRET=your-super-secret-jwt-key
CLIENT_URL=http://localhost:5173
```

## Usage

### Development
```bash
npm run dev  # nodemon server.js
```

### Seed Database (Recommended first)
```bash
npm run seed  # Populates blogs, services, projects, teams, testimonials, etc.
```

### Production
```bash
npm start  # node server.js
```

## API Endpoints
Base URL: `http://localhost:5000/api/v1`

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/auth` | POST /login, /register | No | Admin auth |
| `/blogs` | CRUD | Admin | Blog posts |
| `/testimonials` | CRUD | Admin | Client testimonials |
| `/services` | CRUD | Admin | Company services |
| `/projects` | CRUD | Admin | Portfolio projects |
| `/teams` | GET | No | Team members |
| `/jobs` | CRUD | Admin | Job postings |
| `/applications` | POST | No | Job applications |
| `/inquiries` | POST | No | Contact inquiries |
| `/news-subscription` | POST | No | Newsletter signup |
| `/clients` | CRUD | Admin | Client management |
| `/settings` | CRUD | Admin | Site settings |
| `/feedback-tokens` | POST | No | Feedback submission |
| `/uploads` | POST | Admin | File uploads |

**Auth**: Use `protectAdmin` middleware for admin routes. JWT in cookies.

## Project Structure
```
backend/
├── src/
│   ├── config/     # DB, config
│   ├── controllers/ # Business logic
│   ├── models/     # Mongoose schemas
│   ├── routes/     # Express routes
│   ├── middleware/ # Auth, upload, errors
│   ├── crud/       # Factory pattern
│   ├── seeds/      # Data seeding
│   └── utils/      # Helpers
├── uploads/        # Static files
├── index.js        # Bootstrap
└── server.js       # Entry point
```






