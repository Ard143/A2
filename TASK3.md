# TASK 3: Kubernetes Deployment

## Overview
The Containerized Todo App was successfully deployed to a Kubernetes cluster using declarative YAML manifests.

We deployed 3 core components:
1. **Frontend**: 3 replicas of the Nginx web server, exposed via a NodePort Service.
2. **Backend**: 3 replicas of the Node.js Express API, exposed via a NodePort Service.
3. **MongoDB**: 1 replica with persistent storage, exposed internally via a Headless ClusterIP Service.

---

## 1. Applying the YAML Manifests

The deployment was fully declarative. All files in the `k8s/` directory were applied at once.

```bash
kubectl apply -f k8s/
```

This created the following resources:
- `deployment.apps/backend`
- `service/backend`
- `deployment.apps/frontend`
- `service/frontend`
- `horizontalpodautoscaler.autoscaling/backend-hpa`
- `deployment.apps/mongo`
- `persistentvolume/mongo-pv`
- `persistentvolumeclaim/mongo-pvc`
- `service/mongo`

---

## 2. Verifying the Deployment

### Running Pods & Replicas
We verified that out of our defined replicas, all are running successfully across the cluster nodes.

![Task 3 Pods and Services](screenshots/task3_pods_svc.png)

**Command Used:**
```bash
kubectl get pods -o wide
kubectl get deployments
kubectl get svc
```

**Observations from the output:**
- **Backend Pods**: 3/3 pods running.
- **Frontend Pods**: 3/3 pods running.
- **MongoDB Pod**: 1/1 pod running.

### Exposing Services

- **Frontend Service**: Configured as `NodePort` mapping port `80` inside to NodePort `30000`.
- **Backend Service**: Configured as `NodePort` mapping port `4000` inside to NodePort `30001`.
- **Mongo Service**: Configured as `ClusterIP: None`, acting as a Headless Service so the backend can resolve `mongo:27017` directly within the cluster without load balancing.
