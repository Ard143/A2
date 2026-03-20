# TASK 5: Application Scaling

## Overview
To handle dynamic loads and sudden spikes in traffic, we implemented automatic horizontal scaling for the Backend Service using a **HorizontalPodAutoscaler (HPA)**.

---

## 1. Configuring the HPA

The HPA scales the `backend` Deployment up and down based on resource utilization. We explicitly defined resource requests and limits in `backend-deployment.yaml` to allow the metrics server to calculate CPU usage.

**backend-deployment.yaml snippet:**
```yaml
resources:
  requests:
    memory: "128Mi"
    cpu: "250m"
  limits:
    memory: "256Mi"
    cpu: "500m"
```

**hpa-backend.yaml:**
```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: backend-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: backend
  minReplicas: 2
  maxReplicas: 5
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70
```

---

## 2. Verifying the Autoscaler Configuration

The HPA is successfully targeting the Backend deployment. It is configured to keep between 2 and 5 replicas running so that average CPU utilization remains at or below 70%.

![HPA Configuration Details](screenshots/task5_hpa.png)

**Command Used:**
```bash
kubectl get hpa
kubectl describe hpa backend-hpa
```

**Observations from the output:**
- **Name**: `backend-hpa`
- **Reference**: `Deployment/backend`
- **Min Pods**: `2`
- **Max Pods**: `5`
- **Targets**: CPU Utilization `<unknown>/70%` (Currently `<unknown>` because no load generator is running, but the threshold of 70% is correct).
- **Current Replicas / Desired Replicas**: The deployment began with 3 static replicas, and the HPA will automatically adjust this number within the [2-5] boundary based on the target settings.

---

## Final Cluster Overview

A final overview of all running components in our cluster namespace, verifying that Deployments, Services, ReplicaSets, and our HPA are all successfully integrated and active:

![Full Cluster Overview](screenshots/task345_all.png)

**Command Used:**
```bash
kubectl get all
```
