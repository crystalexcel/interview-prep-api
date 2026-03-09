# Interview Prep Platform API

Backend API for an interview preparation platform where users can register, browse problems, submit solutions, track progress, and save favourites.

## Stack
- Node.js
- Express
- PostgreSQL
- Prisma ORM
- JWT auth

## Features
- Register / login / refresh / logout
- Problems API
- Solution submissions
- Progress tracking
- Favourites
- Pagination, validation, rate limiting, error handling

## Run locally
```bash
npm install
cp .env.example .env
npx prisma generate
npx prisma migrate dev --name init
npm run seed
npm run dev
```

## Main endpoints
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`
- `POST /auth/logout`
- `GET /problems`
- `GET /problems/:id`
- `POST /problems` (authenticated)
- `POST /solutions` (authenticated)
- `GET /solutions/my` (authenticated)
- `GET /progress` (authenticated)
- `POST /favorites/:problemId` (authenticated)
- `GET /favorites` (authenticated)
- `DELETE /favorites/:problemId` (authenticated)
