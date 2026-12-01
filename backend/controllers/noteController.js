const mongoose = require("mongoose");
const Note = require("../models/Note");

const FIELDS = ["title", "subject", "description", "category"];

// Keep only the fields we allow from the request body
const pickFields = (body = {}) =>
  FIELDS.reduce((acc, key) => {
    if (body[key] !== undefined) acc[key] = body[key];
    return acc;
  }, {});

const badId = (res) => res.status(400).json({ success: false, message: "Invalid note ID" });

// GET /api/notes?search=&subject=&category=
const getNotes = async (req, res, next) => {
  try {
    const { search, subject, category } = req.query;
    const filter = {};
    if (search) filter.title = { $regex: String(search).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };
    if (subject) filter.subject = subject;
    if (category) filter.category = category;

    const notes = await Note.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: notes.length, data: notes });
  } catch (err) {
    next(err);
  }
};

// GET /api/notes/:id
const getNote = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return badId(res);
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ success: false, message: "Note not found" });
    res.status(200).json({ success: true, data: note });
  } catch (err) {
    next(err);
  }
};

// POST /api/notes
const createNote = async (req, res, next) => {
  try {
    const data = pickFields(req.body);
    if (Object.keys(data).length === 0) {
      return res.status(400).json({ success: false, message: "Request body cannot be empty" });
    }
    const note = await Note.create(data);
    res.status(201).json({ success: true, message: "Note created", data: note });
  } catch (err) {
    next(err);
  }
};

// PUT /api/notes/:id
const updateNote = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return badId(res);
    const data = pickFields(req.body);
    if (Object.keys(data).length === 0) {
      return res.status(400).json({ success: false, message: "Request body cannot be empty" });
    }
    const note = await Note.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    });
    if (!note) return res.status(404).json({ success: false, message: "Note not found" });
    res.status(200).json({ success: true, message: "Note updated", data: note });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/notes/:id
const deleteNote = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return badId(res);
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) return res.status(404).json({ success: false, message: "Note not found" });
    res.status(200).json({ success: true, message: "Note deleted", data: note });
  } catch (err) {
    next(err);
  }
};

module.exports = { getNotes, getNote, createNote, updateNote, deleteNote };
