const express = require('express');
const { MongoClient } = require('mongodb');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const port = 4000;
const mongoUri = process.env.MONGO_URI || 'mongodb://mongo:27017/todos';

let db;

async function connectDB() {
  try {
    const client = new MongoClient(mongoUri);
    await client.connect();
    db = client.db('todos');
    console.log('✅ Connected to MongoDB');

    // Seed some initial data if collection is empty
    const count = await db.collection('todos').countDocuments();
    if (count === 0) {
      await db.collection('todos').insertMany([
        { id: 1, task: 'Learn Docker', completed: false, createdAt: new Date() },
        { id: 2, task: 'Write Kubernetes YAMLs', completed: false, createdAt: new Date() },
        { id: 3, task: 'Deploy on K8s cluster', completed: false, createdAt: new Date() },
      ]);
      console.log('✅ Seeded initial todos');
    }
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
  }
}

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'todo-backend', timestamp: new Date() });
});

app.get('/todos', async (req, res) => {
  try {
    if (!db) await connectDB();
    const todos = await db.collection('todos').find({}).toArray();
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/todos', async (req, res) => {
  try {
    if (!db) await connectDB();
    const todo = {
      id: Date.now(),
      task: req.body.task,
      completed: false,
      createdAt: new Date()
    };
    await db.collection('todos').insertOne(todo);
    res.status(201).json(todo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/todos/:id', async (req, res) => {
  try {
    if (!db) await connectDB();
    await db.collection('todos').deleteOne({ id: parseInt(req.params.id) });
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

connectDB().then(() => {
  app.listen(port, () => console.log(`🚀 Backend running on port ${port}`));
}).catch(() => {
  app.listen(port, () => console.log(`🚀 Backend running on port ${port} (DB not connected yet)`));
});
