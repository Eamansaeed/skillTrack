import express from "express";
import Session from "../models/Session.js";

const router = express.Router();

// GET /api/sessions - get all sessions
router.get("/", async (req, res, next) => {
  try {
    const sessions = await Session.find().sort({ createdAt: -1 });
    res.status(200).json(sessions);
  } catch (error) {
    next(error);
  }
});

// GET /api/sessions/:id - get one session
router.get("/:id", async (req, res, next) => {
  try {
    const session = await Session.findById(req.params.id);
    if (!session) {
      return res.status(404).json({ message: "Session not found" });
    }
    res.status(200).json(session);
  } catch (error) {
    next(error);
  }
});

// POST /api/sessions - create session
router.post("/", async (req, res, next) => {
  try {
    const { title, topic, hours, notes } = req.body;
    const session = await Session.create({ title, topic, hours, notes });
    res.status(201).json(session);
  } catch (error) {
    next(error);
  }
});

// PUT /api/sessions/:id - update session
router.put("/:id", async (req, res, next) => {
  try {
    const { title, topic, hours, notes, completed } = req.body;
    const session = await Session.findById(req.params.id);

    if (!session) {
      return res.status(404).json({ message: "Session not found" });
    }

    session.title = title ?? session.title;
    session.topic = topic ?? session.topic;
    session.hours = hours ?? session.hours;
    session.notes = notes ?? session.notes;
    session.completed = completed ?? session.completed;

    const updated = await session.save();
    res.status(200).json(updated);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/sessions/:id - delete session
router.delete("/:id", async (req, res, next) => {
  try {
    const session = await Session.findById(req.params.id);
    if (!session) {
      return res.status(404).json({ message: "Session not found" });
    }
    await session.deleteOne();
    res.status(200).json({ message: "Session deleted" });
  } catch (error) {
    next(error);
  }
});

export default router;