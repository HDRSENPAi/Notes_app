import Note from "../models/models.js";

const getNotes = async (_, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.status(200).json(notes);
  } catch (error) {
    res.status(500).json({ error: "Unable to fetch notes." });
  }
};

const getSingleNote = async (req, res) => {
  try {
    const { id } = req.params;
    const note = await Note.findById(id);
    if (!note) {
      return res.status(404).json({ error: "Note not found." });
    }
    res.status(200).json(note);
  } catch (error) {
    res.status(500).json({ error: "Unable to fetch note." });
  }
};

const createNote = async (req, res) => {
  try {
    const note = await Note.create(req.body);
    res.status(201).json(note);
  } catch (error) {
    res.status(500).json({ error: "Unable to create note." });
  }
};

const updateNote = async (req, res) => {
  try {
    const { id } = req.params;
    const note = await Note.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!note) return res.status(404).json({ error: "Note not found." });
    res.status(200).json(note);
  } catch (error) {
    res.status(500).json({ error: "Unable to update note." });
  }
};

const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;
    const note = await Note.findByIdAndDelete(id);
    if (!note) return res.status(404).json({ error: "Note not found." });
    res.status(200).json({ message: "Note deleted successfully." });
  } catch (error) {
    res.status(500).json({ error: "Unable to delete note." });
  }
};

export { getNotes, getSingleNote, createNote, updateNote, deleteNote };
