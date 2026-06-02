import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

const PORT = 3000;
const DB_FILE = path.join(process.cwd(), "database.json");

// Helper function to read persistent JSON DB state on system file
function readDB() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ users: {}, courseProgress: {} }, null, 2));
  }
  try {
    return JSON.parse(fs.readFileSync(DB_FILE, "utf-8"));
  } catch (err) {
    return { users: {}, courseProgress: {} };
  }
}

// Helper function to write persistent state
function writeDB(data: any) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // REST API: Load detailed progress state for a specific user
  app.get("/api/progress/:email", (req, res) => {
    const { email } = req.params;
    const db = readDB();
    const userProgress = db.courseProgress[email] || {};
    res.json({ progress: userProgress });
  });

  // REST API: Save progress for a course exercise in database
  app.post("/api/progress", (req, res) => {
    const { email, courseId, exerciseId, completed, userAnswer } = req.body;
    
    if (!email || !courseId || !exerciseId) {
      return res.status(400).json({ error: "Missing required coordinates" });
    }

    const db = readDB();
    if (!db.courseProgress[email]) {
      db.courseProgress[email] = {};
    }
    if (!db.courseProgress[email][courseId]) {
      db.courseProgress[email][courseId] = {};
    }

    db.courseProgress[email][courseId][exerciseId] = {
      completed,
      userAnswer,
      completedAt: completed ? new Date().toISOString() : null
    };

    writeDB(db);
    res.json({ success: true, progress: db.courseProgress[email][courseId] });
  });

  // REST API: Get Profile details
  app.get("/api/profile/:email", (req, res) => {
    const { email } = req.params;
    const db = readDB();
    const profile = db.users[email] || null;
    res.json({ profile });
  });

  // REST API: Update Profile
  app.post("/api/profile", (req, res) => {
    const { email, name, avatarSeed, bio, targetRole } = req.body;
    
    if (!email) {
      return res.status(400).json({ error: "Missing email parameter" });
    }

    const db = readDB();
    db.users[email] = {
      email,
      name,
      avatarSeed,
      bio,
      targetRole,
      updatedAt: new Date().toISOString()
    };

    writeDB(db);
    res.json({ success: true, profile: db.users[email] });
  });

  // Serve static assets in production or integrate dev middleware in workspace
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[BUILDIN SERVER] Full-stack architecture live at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("FATAL SERVER CRASH ON STARTUP:", err);
});
