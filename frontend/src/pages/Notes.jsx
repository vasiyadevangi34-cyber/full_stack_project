import { useEffect, useMemo, useState } from "react";
import * as api from "../api.js";
import NoteForm, { CATEGORIES } from "../components/NoteForm.jsx";
import NoteCard from "../components/NoteCard.jsx";
import Alert from "../components/Alert.jsx";

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  useEffect(() => {
    api.getNotes()
      .then(setNotes)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const subjects = useMemo(() => [...new Set(notes.map((n) => n.subject))].sort(), [notes]);

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return notes.filter(
      (n) =>
        (!q || n.title.toLowerCase().includes(q)) &&
        (!subjectFilter || n.subject === subjectFilter) &&
        (!categoryFilter || n.category === categoryFilter)
    );
  }, [notes, search, subjectFilter, categoryFilter]);

  const flash = (msg) => {
    setSuccess(msg);
    setError("");
  };

  const handleSubmit = async (data) => {
    setSaving(true);
    setError("");
    try {
      if (editing) {
        const updated = await api.updateNote(editing._id, data);
        setNotes((list) => list.map((n) => (n._id === updated._id ? updated : n)));
        setEditing(null);
        flash("Note updated.");
      } else {
        const created = await api.createNote(data);
        setNotes((list) => [created, ...list]);
        flash("Note added.");
      }
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (note) => {
    if (!window.confirm(`Delete "${note.title}"? This cannot be undone.`)) return;
    try {
      await api.deleteNote(note._id);
      setNotes((list) => list.filter((n) => n._id !== note._id));
      if (editing?._id === note._id) setEditing(null);
      flash("Note deleted.");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (note) => {
    setEditing(note);
    setSuccess("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="page">
      <h1>My notes</h1>
      <Alert type="success" onClose={() => setSuccess("")}>{success}</Alert>
      <Alert type="error" onClose={() => setError("")}>{error}</Alert>

      <div className="notes-layout">
        <aside>
          <NoteForm
            editingNote={editing}
            onSubmit={handleSubmit}
            onCancel={() => setEditing(null)}
            saving={saving}
            subjects={subjects}
          />
        </aside>

        <div>
          <div className="toolbar">
            <input
              type="search"
              aria-label="Search notes by title"
              placeholder="Search by title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select aria-label="Filter by subject" value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)}>
              <option value="">All subjects</option>
              {subjects.map((s) => <option key={s}>{s}</option>)}
            </select>
            <select aria-label="Filter by category" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              <option value="">All categories</option>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>

          {loading ? (
            <p className="state">Loading your notes...</p>
          ) : notes.length === 0 && !error ? (
            <div className="state card">
              <h3>No notes yet</h3>
              <p className="muted">Fill in the form to add your first note.</p>
            </div>
          ) : visible.length === 0 ? (
            <div className="state card">
              <h3>No matching notes</h3>
              <p className="muted">Try a different search or clear the filters.</p>
            </div>
          ) : (
            <>
              <p className="muted count">{visible.length} {visible.length === 1 ? "note" : "notes"}</p>
              <div className="grid two">
                {visible.map((n) => (
                  <NoteCard key={n._id} note={n} onEdit={handleEdit} onDelete={handleDelete} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
