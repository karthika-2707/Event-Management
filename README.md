# Event Management (React + Express)

This repo contains a simple Event Management app:

- `server/` - Express API (stores events in a JSON file)
- `client/` - Vite + React frontend

Quick start

1. Install dependencies for both projects:

```bash
npm run install:all
```

2. Run both servers in development (requires `concurrently`):

```bash
npm run dev
```

- Backend API: http://localhost:4000/api/events
- Frontend: http://localhost:5173 (Vite) — API requests are proxied to the backend

To build the frontend and serve from the backend:

```bash
cd client && npm run build
cd ..
npm start
```

Then open http://localhost:4000

