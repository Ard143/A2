# TASK 2: Multi-Container Setup using Docker Compose

## Overview
All 3 services (Frontend, Backend, MongoDB) are orchestrated together using **Docker Compose**.  
A single `docker-compose.yml` defines networking, environment variables, port mappings, and volumes.

---

## docker-compose.yml

```yaml
version: '3.8'

services:
  frontend:
    build: ./frontend
    container_name: todo-frontend
    ports:
      - "3000:80"
    depends_on:
      - backend
    networks:
      - todo-network

  backend:
    build: ./backend
    container_name: todo-backend
    ports:
      - "4000:4000"
    environment:
      - MONGO_URI=mongodb://mongo:27017/todos
    depends_on:
      - mongo
    networks:
      - todo-network

  mongo:
    image: mongo:6.0
    container_name: todo-mongo
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db
    networks:
      - todo-network

networks:
  todo-network:
    driver: bridge

volumes:
  mongo-data:
    driver: local
```

---

## Commands Used

### Step 1 — Clone Repository
```bash
git clone https://github.com/Ard143/A2.git
cd A2
```

### Step 2 — Build and Start All Services
```bash
docker-compose up -d --build
```

### Step 3 — Verify with docker-compose ps
```bash
docker-compose ps
```

### Step 4 — View Logs
```bash
docker-compose logs --tail=10
```

### Step 5 — Test Backend
```bash
curl http://localhost:4000/health
curl http://localhost:4000/todos
```

---

## Screenshots

### ✅ docker-compose up --build (Build + Create Containers)
![docker-compose up output](screenshots/task2_compose_up.png)

> All 3 containers created successfully:
> - `Creating todo-mongo ... done`
> - `Creating todo-backend ... done`
> - `Creating todo-frontend ... done`

---

### ✅ docker-compose ps (Service Status)
![docker-compose ps output](screenshots/task2_compose_ps.png)

> All services show **State: Up** with correct port bindings:
> - `todo-backend`: `0.0.0.0:4000->4000/tcp`
> - `todo-frontend`: `0.0.0.0:3000->80/tcp`
> - `todo-mongo`: `0.0.0.0:27017->27017/tcp`

---

### ✅ docker-compose logs
![docker-compose logs](screenshots/task2_compose_logs.png)

> Logs confirm all services started without errors.

---

### ✅ docker ps (Container View)
![docker ps](screenshots/task2_docker_ps.png)

> All 3 containers confirmed running from `docker ps`.

---

### ✅ Service Health Check (curl)
![curl tests](screenshots/task2_curl_tests.png)

> - `curl localhost:4000/health` → `{"status":"ok","service":"todo-backend"}`
> - `curl localhost:4000/todos` → Returns todo list from MongoDB

---

## Summary

| Service | Container Name | Port | Network | Status |
|---------|---------------|------|---------|--------|
| Frontend | `todo-frontend` | 3000→80 | `todo-network` | ✅ Up |
| Backend | `todo-backend` | 4000→4000 | `todo-network` | ✅ Up |
| Database | `todo-mongo` | 27017→27017 | `todo-network` | ✅ Up |

**Key features demonstrated:**
- ✅ 3 services defined in one compose file
- ✅ Custom bridge network (`todo-network`) for inter-container communication
- ✅ Environment variable (`MONGO_URI`) passed to backend
- ✅ Named volume (`mongo-data`) for MongoDB persistence
- ✅ `depends_on` ordering (backend waits for mongo, frontend waits for backend)
