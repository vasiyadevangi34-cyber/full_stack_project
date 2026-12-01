export default function NoteCard({ note, onEdit, onDelete }) {
  const date = new Date(note.createdAt).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <article className="note-card">
      <div className="note-meta">
        <span className="chip chip-subject">{note.subject}</span>
        <span className="chip chip-category">{note.category}</span>
      </div>
      <h3>{note.title}</h3>
      <p className="note-desc">{note.description}</p>
      <footer className="note-foot">
        <time dateTime={note.createdAt}>Created {date}</time>
        <div className="note-actions">
          <button className="btn btn-small btn-ghost" onClick={() => onEdit(note)}>Edit</button>
          <button className="btn btn-small btn-danger" onClick={() => onDelete(note)}>Delete</button>
        </div>
      </footer>
    </article>
  );
}
