# Assignment 2: Containerization and Deployment using Docker & Kubernetes

## Project Overview

A full-stack **Todo Web Application** containerized with Docker and deployed on Kubernetes.  
The application demonstrates multi-container orchestration, persistent storage, and horizontal auto-scaling.

## Tools & Technologies

| Tool | Purpose |
|------|---------|
| Docker | Containerize frontend and backend |
| Docker Compose | Run all 3 services together locally |
| Kubernetes | Production-grade container orchestration |
| Nginx (alpine) | Serve the frontend static files |
| Node.js + Express | REST API backend |
| MongoDB 6.0 | NoSQL database |

---

## Application Architecture

```
┌─────────────────┐       HTTP        ┌──────────────────┐       MongoDB    ┌──────────────────┐
│    Frontend     │ ───────────────► │    Backend       │ ───────────────► │    MongoDB       │
│  Nginx:alpine   │                  │ Node.js / Express │                  │   mongo:6.0      │
│   Port: 80      │                  │    Port: 4000    │                  │   Port: 27017    │
└─────────────────┘                  └──────────────────┘                  └──────────────────┘
```

---

## Project Structure

```
assignment-2-containerization/
├── docker-compose.yml          # Multi-container Docker setup
├── frontend/
│   ├── Dockerfile              # Nginx-based frontend image
│   └── index.html              # Frontend SPA
├── backend/
│   ├── Dockerfile              # Node.js backend image
│   ├── package.json
│   └── server.js               # Express REST API
├── k8s/
│   ├── mongo-pv.yaml           # Persistent Volume
│   ├── mongo-pvc.yaml          # Persistent Volume Claim
│   ├── mongo-deployment.yaml   # MongoDB Deployment
│   ├── mongo-service.yaml      # MongoDB Service (headless)
│   ├── backend-deployment.yaml # Backend Deployment (3 replicas)
│   ├── backend-service.yaml    # Backend NodePort Service
│   ├── frontend-deployment.yaml# Frontend Deployment (3 replicas)
│   ├── frontend-service.yaml   # Frontend NodePort Service
│   └── hpa-backend.yaml        # Horizontal Pod Autoscaler
└── README.md
```

---

## TASK 1: Docker – Build & Run

### Build Images
```bash
# Build frontend image
docker build -t frontend:latest ./frontend

# Build backend image
docker build -t backend:latest ./backend
```

### Run Containers Individually
```bash
# Run MongoDB
docker run -d --name mongo -p 27017:27017 mongo:6.0

# Run Backend
docker run -d --name backend -p 4000:4000 \
  -e MONGO_URI=mongodb://mongo:27017/todos \
  --link mongo backend:latest

# Run Frontend
docker run -d --name frontend -p 3000:80 frontend:latest
```

### Verify
```bash
docker ps
# Visit: http://localhost:3000
# Visit: http://localhost:4000/health
```

---

## TASK 2: Docker Compose – Multi-Container Setup

```bash
# Build and start all 3 services
docker-compose up -d --build

# Check running containers
docker-compose ps
docker ps

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

**Services started:**
- Frontend → http://localhost:3000
- Backend  → http://localhost:4000
- MongoDB  → localhost:27017

---

## TASK 3: Kubernetes Deployment

### Prerequisites
- Docker images must be available in local registry or Docker Hub.
- Kubernetes cluster running (Minikube, LabEx, or Killercoda).

### Build images inside the cluster environment
```bash
docker build -t frontend:latest ./frontend
docker build -t backend:latest ./backend
```

### Apply all Kubernetes manifests
```bash
kubectl apply -f k8s/

# Verify deployments
kubectl get deployments
kubectl get pods
kubectl get services
```

**Replicas:** Frontend → 3, Backend → 3, MongoDB → 1

---

## TASK 4: Persistent Storage

MongoDB data is persisted using a PersistentVolume and PersistentVolumeClaim.

```bash
# View storage resources
kubectl get pv
kubectl get pvc
```

| Resource | Name | Capacity | Access Mode |
|----------|------|----------|-------------|
| PersistentVolume | mongo-pv | 1Gi | ReadWriteOnce |
| PersistentVolumeClaim | mongo-pvc | 1Gi | ReadWriteOnce |

MongoDB mounts the PVC at `/data/db` inside its container.

---

## TASK 5: Horizontal Pod Autoscaling (HPA)

HPA is configured for the **backend** deployment.

```bash
# Apply HPA
kubectl apply -f k8s/hpa-backend.yaml

# Check HPA status
kubectl get hpa
kubectl describe hpa backend-hpa
```

| Parameter | Value |
|-----------|-------|
| Target Deployment | backend |
| Minimum Replicas | 2 |
| Maximum Replicas | 5 |
| CPU Utilization Target | 70% |

---

## Screenshots

Screenshots are saved in the `screenshots/` folder:

1. `docker-ps.png` – Running Docker containers
2. `k8s-pods.png` – Running Kubernetes pods (3 replicas)
3. `k8s-services-hpa.png` – Services and HPA scaling config

---

## Full Kubernetes Deployment (All-in-one)

```bash
# Apply everything at once
kubectl apply -f k8s/

# Watch pod status
kubectl get pods -w

# Get all resources
kubectl get all

# Check HPA
kubectl get hpa
```
