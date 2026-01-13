# Explorer App (Backend + Frontend)

This repository contains a **Folder Explorer application** consisting of:

- **Backend**: Bun + Elysia + Drizzle ORM + MySQL
- **Frontend**: Vue 3 + Vite
- **Database**: MySQL

> ⚠️ **Important note about Docker & Bun**
>
> This project uses **Bun** as runtime and package manager.
> Running with Docker **may be unstable** due to very slow or failed `bun install`
> inside containers (DNS / socket issues have been encountered).
>
> **Manual (non-Docker) installation using Bun is the recommended and most reliable way.**

---

## Project Structure

```
.
├── backend
│   ├── src
│   ├── tests
│   ├── package.json
│   ├── bun.lock
│   └── Dockerfile
├── frontend
│   ├── src
│   ├── tests
│   ├── package.json
│   ├── bun.lock
│   └── Dockerfile
└── docker-compose.yml
```

---

# Version 1 — Manual Installation (Recommended ✅)

## Prerequisites

Make sure you have:

- **Bun** >= 1.0  
  https://bun.sh
- **MySQL** (tested with MySQL 5 / 8)
- **Git**

Verify:
```bash
bun --version
mysql --version
```

---

## Backend Setup (Manual)

### 1. Enter backend directory
```bash
cd backend
```

### 2. Install dependencies
```bash
bun install
```

### 3. Configure environment variables

Create `.env` file:
```env
APP_PORT=3000

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=folders_db
```

### 4. Create database manually
```sql
CREATE DATABASE folders_db;
```

### 5. Run migrations
```bash
bunx drizzle-kit migrate
```

### 6. Start backend
```bash
bun run dev
```

Backend will be available at:
```
http://localhost:3000
```

---

## Frontend Setup (Manual)

### 1. Enter frontend directory
```bash
cd frontend
```

### 2. Install dependencies
```bash
bun install
```

### 3. Configure environment variables

Create `.env` file:
```env
VITE_API_URL=http://localhost:3000
```

### 4. Run frontend
```bash
bun run dev
```

Frontend will be available at:
```
http://localhost:5173
```

---

## Running Tests

### Backend
```bash
cd backend
bun run test
```

### Frontend
```bash
cd frontend
bun run test:unit
```

---

# Version 2 — Docker (Experimental ⚠️)

> ⚠️ **Warning**
>
> Docker setup uses Bun inside containers.
> Due to Bun network instability during `bun install`,
> **Docker builds may be slow or fail**.
>
> Use this only if manual installation is not possible.

---

## Docker Prerequisites

- Docker
- Docker Compose

---

## Run with Docker Compose

From project root:
```bash
docker-compose up --build
```

Services:
- MySQL: `localhost:3308`
- Backend: `localhost:3000`
- Frontend: `localhost:5173`

---

## Known Docker Issues

- `bun install` may:
  - Take extremely long
  - Fail with `FailedToOpenSocket`
- DNS resolution issues inside containers
- Rebuilding images may not cache dependencies well

If you encounter these issues:
➡️ **Switch back to manual Bun installation**

---

## Tech Stack

### Backend
- Bun
- Elysia
- Drizzle ORM
- MySQL

### Frontend
- Vue 3
- Vite
- Vitest
- Axios
- Bootstrap

---

## Notes for Reviewers

- Clean architecture (domain / application / infrastructure)
- Fully unit-tested controllers and components
- Docker provided but marked experimental
- Manual Bun setup is the stable reference environment

---

## License

MIT
