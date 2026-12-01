import { useEffect, useState } from "react";

export const CATEGORIES = ["Lecture", "Assignment", "Exam Prep", "Project", "Reference", "Other"];
const EMPTY = { title: "", subject: "", description: "", category: "Lecture" };

function validate(v) {
  const e = {};
  if (v.title.trim().length < 3) e.title = "Enter a title with at least 3 characters.";
  else if (v.title.trim().length > 100) e.title = "Title must be 100 characters or fewer.";
  if (!v.subject.trim()) e.subject = "Enter a subject, for example Mathematics.";
  if (v.description.trim().length < 5) e.description = "Write a description of at least 5 characters.";
  if (!CATEGORIES.includes(v.category)) e.category = "Choose a category.";
  return e;
}

export default function NoteForm({ editingNote, onSubmit, onCancel, saving, subjects = [] }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  // Fill the form when a note is picked for editing
  useEffect(() => {
    setValues(
      editingNote
        ? {
            title: editingNote.title,
            subject: editingNote.subject,
            description: editingNote.description,
            category: editingNote.category,
          }
        : EMPTY
    );
    setErrors({});
  }, [editingNote]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    const ok = await onSubmit({
      title: values.title.trim(),
      subject: values.subject.trim(),
      description: values.description.trim(),
      category: values.category,
    });
    if (ok && !editingNote) setValues(EMPTY);
  };

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h2>{editingNote ? "Edit note" : "Add a new note"}</h2>

      <div className="field">
        <label htmlFor="title">Note title</label>
        <input id="title" name="title" value={values.title} onChange={handleChange}
          placeholder="e.g. Newton's laws of motion" aria-invalid={!!errors.title} />
        {errors.title && <p className="field-error">{errors.title}</p>}
      </div>

      <div className="row">
        <div className="field">
          <label htmlFor="subject">Subject</label>
          <input id="subject" name="subject" list="subject-list" value={values.subject}
            onChange={handleChange} placeholder="e.g. Physics" aria-invalid={!!errors.subject} />
          <datalist id="subject-list">
            {subjects.map((s) => <option key={s} value={s} />)}
          </datalist>
          {errors.subject && <p className="field-error">{errors.subject}</p>}
        </div>
        <div className="field">
          <label htmlFor="category">Category</label>
          <select id="category" name="category" value={values.category} onChange={handleChange}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          {errors.category && <p className="field-error">{errors.category}</p>}
        </div>
      </div>

      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea id="description" name="description" rows="5" value={values.description}
          onChange={handleChange} placeholder="Write your note here..." aria-invalid={!!errors.description} />
        {errors.description && <p className="field-error">{errors.description}</p>}
      </div>

      <div className="form-actions">
        <button className="btn" type="submit" disabled={saving}>
          {saving ? "Saving..." : editingNote ? "Save changes" : "Add note"}
        </button>
        {editingNote && (
          <button className="btn btn-ghost" type="button" onClick={onCancel}>Cancel</button>
        )}
      </div>
    </form>
  );
}
