import express from "express";
import cors from "cors";
import {
  getAllBugs,
  getBugById,
  createBug,
  updateBug,
  patchBug,
  deleteBug
} from "./data/bugsStore.js";
import { validateBugPayload } from "./middleware/validateBug.js";

const app = express();

const allowedOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";

app.use(
  cors({
    origin: allowedOrigin,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"]
  })
);

app.use(express.json());

// Catch malformed JSON syntax errors and return JSON instead of HTML
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      message: "Invalid JSON payload.",
      errors: { body: "Malformed JSON syntax." }
    });
  }
  next(err);
});

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
});

app.get("/api/bugs", (req, res) => {
  const { status, severity, q } = req.query;
  let results = getAllBugs();

  if (status) {
    results = results.filter((b) => b.status === status);
  }
  if (severity) {
    results = results.filter((b) => b.severity === severity);
  }
  if (q && q.trim() !== "") {
    const query = q.trim().toLowerCase();
    results = results.filter((b) => b.title.toLowerCase().includes(query));
  }

  res.status(200).json(results);
});

app.get("/api/bugs/:id", (req, res) => {
  const id = Number(req.params.id);
  const bug = getBugById(id);

  if (!bug) {
    return res.status(404).json({ message: `Bug with id ${req.params.id} not found.` });
  }
  res.status(200).json(bug);
});

app.post("/api/bugs", (req, res) => {
  const errors = validateBugPayload(req.body, false);
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      message: "Validation failed.",
      errors
    });
  }

  const created = createBug(req.body);
  res.status(201).json(created);
});

app.put("/api/bugs/:id", (req, res) => {
  const id = Number(req.params.id);
  const existing = getBugById(id);
  if (!existing) {
    return res.status(404).json({ message: `Bug with id ${req.params.id} not found.` });
  }

  const errors = validateBugPayload(req.body, false);
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      message: "Validation failed.",
      errors
    });
  }

  const updated = updateBug(id, req.body);
  res.status(200).json(updated);
});

app.patch("/api/bugs/:id", (req, res) => {
  const id = Number(req.params.id);
  const existing = getBugById(id);
  if (!existing) {
    return res.status(404).json({ message: `Bug with id ${req.params.id} not found.` });
  }

  const errors = validateBugPayload(req.body, true);
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      message: "Validation failed.",
      errors
    });
  }

  const patched = patchBug(id, req.body);
  res.status(200).json(patched);
});

app.delete("/api/bugs/:id", (req, res) => {
  const id = Number(req.params.id);
  const deleted = deleteBug(id);
  if (!deleted) {
    return res.status(404).json({ message: `Bug with id ${req.params.id} not found.` });
  }
  res.status(204).send();
});

// Unknown route handler -> JSON 404 (never HTML)
app.use((req, res) => {
  res.status(404).json({
    message: `Route ${req.method} ${req.originalUrl} not found.`
  });
});

export default app;
