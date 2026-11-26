const express = require("express");
const cors = require("cors");
const fs = require("fs").promises;
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const DATA_FILE = path.join(__dirname, "data", "tasks.json");
const FRONTEND_DIR = path.join(__dirname, "..", "frontend");

const VALID_STATUSES = ["Completed", "In Progress", "Not Started"];

app.use(cors());
app.use(express.json());
app.use(express.static(FRONTEND_DIR));

async function readTasks() {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw);
}

async function writeTasks(tasks) {
  await fs.writeFile(DATA_FILE, JSON.stringify(tasks, null, 2), "utf-8");
}

function normalizeStatus(statusInput) {
  if (typeof statusInput !== "string") return null;
  const cleaned = statusInput.trim().toLowerCase();
  if (cleaned === "completed") return "Completed";
  if (cleaned === "in progress" || cleaned === "in_progress") return "In Progress";
  if (cleaned === "not started" || cleaned === "not_started") return "Not Started";
  return null;
}

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "TechBridge Task Management API" });
});

app.get("/api/tasks", async (req, res) => {
  try {
    const tasks = await readTasks();
    res.status(200).json({ tasks });
  } catch (err) {
    console.error("Error reading tasks:", err);
    res.status(500).json({ error: "Failed to load internship tasks from server." });
  }
});

app.get("/api/tasks/:id", async (req, res) => {
  const taskId = Number(req.params.id);
  if (!Number.isInteger(taskId) || taskId <= 0) {
    return res.status(400).json({ error: "Invalid task ID. Please provide a positive number." });
  }

  try {
    const tasks = await readTasks();
    const task = tasks.find((t) => Number(t.id) === taskId);
    if (!task) {
      return res.status(404).json({ error: `Task with ID ${taskId} not found.` });
    }
    res.status(200).json({ task });
  } catch (err) {
    console.error("Error fetching single task:", err);
    res.status(500).json({ error: "Failed to fetch task details." });
  }
});

app.put("/api/tasks/:id", async (req, res) => {
  const taskId = Number(req.params.id);
  if (!Number.isInteger(taskId) || taskId <= 0) {
    return res.status(400).json({ error: "Invalid task ID." });
  }

  const normalizedStatus = normalizeStatus(req.body.status);
  if (!normalizedStatus || !VALID_STATUSES.includes(normalizedStatus)) {
    return res.status(400).json({
      error: "Invalid status value. Allowed statuses: Completed, In Progress, Not Started."
    });
  }

  try {
    const tasks = await readTasks();
    const index = tasks.findIndex((t) => Number(t.id) === taskId);
    if (index === -1) {
      return res.status(404).json({ error: `Task with ID ${taskId} not found.` });
    }

    tasks[index] = {
      ...tasks[index],
      status: normalizedStatus
    };

    await writeTasks(tasks);
    res.status(200).json({
      message: `Task ${taskId} updated to ${normalizedStatus}.`,
      task: tasks[index]
    });
  } catch (err) {
    console.error("Error updating task:", err);
    res.status(500).json({ error: "Failed to update task on server." });
  }
});

app.listen(PORT, () => {
  console.log(`TechBridge Task Management API running at http://localhost:${PORT}`);
  console.log(`Dashboard URL: http://localhost:${PORT}/dashboard.html`);
});