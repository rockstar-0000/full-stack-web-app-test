# Interview App

Full-stack monorepo: Vite + React frontend, Express API, Prisma + SQLite database.

## Project Structure

```
interview-app/
├── apps/
│   ├── api/                  # Express API (port 3001)
│   │   └── src/
│   │       ├── index.js
│   │       └── routes/
│   │           └── tasks.js
│   └── web/                  # Vite + React (port 5173)
│       ├── index.html
│       └── src/
│           ├── main.jsx
│           └── App.jsx
├── packages/
│   └── db/                   # Prisma schema + PrismaClient
│       ├── prisma/
│       │   └── schema.prisma
│       └── src/
│           └── index.js
├── .env.example
├── .gitignore
├── package.json              # npm workspaces root
└── README.md
```

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.example packages/db/.env
```

> The `DATABASE_URL` in `packages/db/.env` points to `file:./dev.db` (SQLite file inside `packages/db/`).

### 3. Run database migration

```bash
npm run db:migrate
```

This creates the SQLite database and applies the `Task` schema.

### 4. Start development servers

```bash
npm run dev
```

Both servers start concurrently:

- **API** → http://localhost:3001
- **Web** → http://localhost:5173 (proxies `/api` to the API server)

## API Endpoints

| Method | Path           | Description    |
| ------ | -------------- | -------------- |
| GET    | /api/health    | Health check   |
| GET    | /api/tasks     | List all tasks |
| GET    | /api/tasks/:id | Get task by ID |
| POST   | /api/tasks     | Create a task  |
| PATCH  | /api/tasks/:id | Update a task  |
| DELETE | /api/tasks/:id | Delete a task  |

### Create a task (example)

```bash
curl -X POST http://localhost:3001/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "My first task", "description": "Optional description"}'
```

## Useful Scripts

| Command               | Description                        |
| --------------------- | ---------------------------------- |
| `npm run dev`         | Start API + Web in parallel        |
| `npm run dev:api`     | Start API only                     |
| `npm run dev:web`     | Start Web only                     |
| `npm run db:migrate`  | Run Prisma migrations              |
| `npm run db:generate` | Regenerate Prisma client           |
| `npm run db:studio`   | Open Prisma Studio (DB GUI)        |
| `npm run build`       | Build the React app for production |
