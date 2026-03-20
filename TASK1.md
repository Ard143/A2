# TASK 1: Docker Containerization

## Overview
Containerized the **Todo App** (Frontend + Backend + MongoDB) using Docker.  
Each service has its own `Dockerfile` and runs as an isolated container.

---

## Dockerfiles

### Frontend (`frontend/Dockerfile`)
```dockerfile
FROM nginx:alpine
COPY index.html /usr/share/nginx/html/
EXPOSE 80
```

### Backend (`backend/Dockerfile`)
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package.json .
RUN npm install
COPY server.js .
EXPOSE 4000
CMD ["node", "server.js"]
```

---

## Commands Used

### Step 1 — Clone the Repository
```bash
git clone https://github.com/Ard143/A2.git
cd A2
```

### Step 2 — Build Docker Images
```bash
docker build -t frontend:latest ./frontend
docker build -t backend:latest ./backend
```

### Step 3 — Run Containers
```bash
docker run -d --name todo-frontend -p 3000:80 frontend:latest
docker run -d --name todo-backend  -p 4000:4000 backend:latest
```

### Step 4 — Verify
```bash
docker ps
docker images
docker logs todo-backend
curl http://localhost:4000/health
```

---

## Screenshots

### ✅ Running Docker Containers (`docker ps`)
![docker ps - all 3 containers running](screenshots/task1_docker_ps.png)

> Shows **todo-frontend** (port 3000→80), **todo-backend** (port 4000), and **todo-mongo** (port 27017) all with status **Up**.

---

### ✅ Built Docker Images (`docker images`)
![docker images](screenshots/task1_docker_images.png)

> Shows **a2_frontend:latest** (62.2 MB) and **a2_backend:latest** (152 MB) successfully built.

---

### ✅ Backend Logs (`docker logs todo-backend`)
![docker logs](screenshots/task1_docker_logs.png)

> Backend shows:
> - ✅ Connected to MongoDB  
> - ✅ Seeded initial todos  
> - 🚀 Backend running on port 4000  

---

### ✅ Health Endpoint Verification (`curl`)
![curl health check](screenshots/task1_curl_health.png)

> Response: `{"status":"ok","service":"todo-backend","timestamp":"2026-03-20T10:23:37.140Z"}`

---

## Summary

| Component | Image | Port | Status |
|-----------|-------|------|--------|
| Frontend | `a2_frontend:latest` | 3000→80 | ✅ Running |
| Backend | `a2_backend:latest` | 4000→4000 | ✅ Running |
| Database | `mongo:6.0` | 27017→27017 | ✅ Running |
