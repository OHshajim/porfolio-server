require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const Project = require("./models/Project");
const Experience = require("./models/Experience");
const Certificate = require("./models/Certificate");

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  const ready = mongoose.connection.readyState === 1;
  res.json({ ok: true, db: ready ? "connected" : "disconnected" });
});

app.get("/api/projects", async (_req, res) => {
  try {
    const items = await Project.find().sort({ order: 1, createdAt: -1 }).lean();
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: "Failed to load projects" });
  }
});

app.get("/api/experiences", async (_req, res) => {
  try {
    const items = await Experience.find().sort({ order: 1, createdAt: -1 }).lean();
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: "Failed to load experiences" });
  }
});

app.get("/api/certificates", async (_req, res) => {
  try {
    const items = await Certificate.find().sort({ order: 1, createdAt: -1 }).lean();
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: "Failed to load certificates" });
  }
});

async function start() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("Missing MONGODB_URI in environment");
    process.exit(1);
  }

  await mongoose.connect(uri);
  console.log("MongoDB connected");

  app.listen(PORT, () => {
    console.log(`Portfolio server listening on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error(err);
  process.exit(1);
});
