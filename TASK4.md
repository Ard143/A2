# TASK 4: Persistent Storage

## Overview
Because Pods are ephemeral, any data stored directly in them is lost when the Pod is deleted. To address this, we configured **Persistent Storage** for our MongoDB database in Kubernetes.

This was achieved using a **PersistentVolume (PV)** and a **PersistentVolumeClaim (PVC)**. The MongoDB deployment mounts this volume to ensure the Todo List survives restarts.

---

## 1. Creating the PV and PVC

We defined a `PersistentVolume` using `hostPath` (since this is a single-node/local cluster setup) to allocate 1Gi of storage on the node.
We then created a `PersistentVolumeClaim` that our Mongo deployment uses to request this storage.

**mongo-pv.yaml:**
```yaml
apiVersion: v1
kind: PersistentVolume
metadata:
  name: mongo-pv
  labels:
    type: local
spec:
  storageClassName: manual
  capacity:
    storage: 1Gi
  accessModes:
    - ReadWriteOnce
  hostPath:
    path: /data/mongo
```

**mongo-pvc.yaml:**
```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: mongo-pvc
spec:
  storageClassName: manual
  accessModes:
    - ReadWriteOnce
  resources:
    requests:
      storage: 1Gi
```

---

## 2. Mounting the Volume in MongoDB

The Mongo Deployment uses the PVC to mount the volume to `/data/db`, which is MongoDB's default data directory.

```yaml
    volumes:
      - name: mongo-storage
        persistentVolumeClaim:
          claimName: mongo-pvc
    containers:
      - name: mongo
        image: mongo:6.0
        volumeMounts:
          - mountPath: /data/db
            name: mongo-storage
```

---

## 3. Verifying Persistent Storage

We can verify that the Persistent Volume has been successfully created and that the Claim is "Bound" to it.

![Persistent Storage Bound Verification](screenshots/task4_pv_pvc.png)

**Command Used:**
```bash
kubectl get pv
kubectl get pvc
```

**Observations from the output:**
- **pv/mongo-pv**: Shows Capacity `1Gi`, StorageClass `manual`, and Status **`Bound`**.
- **pvc/mongo-pvc**: Successfully claims the volume `mongo-pv` and its Status is **`Bound`**. 

Because they are bound, any data inserted into the Todo App is permanently saved to the volume, surviving any Pod failures or redeployments.
