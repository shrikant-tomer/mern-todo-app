import express from "express";
import mongoose from "mongoose";
import Todo from "../models/Todo.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect every Todo route
router.use(authMiddleware);

// GET all personal todos
router.get("/", async (req, res) => {
  try {
    const todos = await Todo.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json(todos);
  } catch (error) {
    console.error("Fetch Todos Error:", error);
    res.status(500).json({ message: "Unable to fetch todos." });
  }
});

// GET a single personal todo
router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid Todo ID." });
    }

    const todo = await Todo.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!todo) {
      return res.status(404).json({ message: "Todo not found." });
    }

    res.status(200).json(todo);
  } catch (error) {
    console.error("Fetch Todo Error:", error);
    res.status(500).json({ message: "Unable to fetch todo." });
  }
});

// CREATE a personal todo
router.post("/", async (req, res) => {
  try {
    const { title, description, dueDate, complete } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: "Title is required." });
    }

    const todo = await Todo.create({
      title: title.trim(),
      description,
      dueDate,
      complete,
      user: req.user.id,
    });

    res.status(201).json(todo);
  } catch (error) {
    console.error("Create Todo Error:", error);
    res.status(500).json({ message: "Unable to create todo." });
  }
});

// UPDATE a personal todo
router.patch("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid Todo ID." });
    }

    const { title, description, dueDate, complete } = req.body;

    const updates = {};

    if (title !== undefined) {
      if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({ message: "Valid title is required." });
      }
      updates.title = title.trim();
    }

    if (description !== undefined) updates.description = description;
    if (dueDate !== undefined) updates.dueDate = dueDate;
    if (complete !== undefined) updates.complete = complete;

    const todo = await Todo.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      updates,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!todo) {
      return res.status(404).json({ message: "Todo not found." });
    }

    res.status(200).json(todo);
  } catch (error) {
    console.error("Update Todo Error:", error);
    res.status(500).json({ message: "Unable to update todo." });
  }
});

// DELETE a personal todo
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid Todo ID." });
    }

    const todo = await Todo.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!todo) {
      return res.status(404).json({ message: "Todo not found." });
    }

    res.status(200).json({
      message: "Todo deleted successfully.",
    });
  } catch (error) {
    console.error("Delete Todo Error:", error);
    res.status(500).json({ message: "Unable to delete todo." });
  }
});

export default router;
