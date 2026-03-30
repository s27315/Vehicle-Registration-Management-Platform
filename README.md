# Vehicle Registration & Management Platform

A React-based frontend for managing vehicle registrations, ownership records, and insurance details.

## Highlights

- Client-side authentication with protected routes
- Searchable home and dashboard vehicle tables
- Multi-step create and edit flows powered by React Hook Form and Zod
- Vehicle detail tabs for info, owner, registration, and insurance
- Configurable API base URL with local demo fallback when the backend is unavailable
- Toast feedback, delete confirmation, and responsive UI styling

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173`

### Demo Login

```txt
Email: test@gmail.com
Password: Password!234
```

## Environment

Copy `.env.example` if you want to point the frontend at a different backend:

```bash
VITE_API_BASE_URL=/api
VITE_API_PROXY_TARGET=https://vehicle-registration-api.onrender.com
```

## Project Structure

```txt
src/
  components/   reusable UI building blocks
  context/      auth state and session persistence
  pages/        home, dashboard, login, and vehicle flows
  schemas/      zod validation rules
  services/     api client and demo fallback data access
```

## Build

```bash
npm run build
```

## Deployment

`vercel.json` is included for SPA routing support on Vercel.
