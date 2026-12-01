import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-text">
            <h1>Every study note, in one calm place.</h1>
            <p>
              Welcome to MyNotes. Write down what you learn, sort it by subject and category,
              and find any note again in seconds.
            </p>
            <div className="hero-actions">
              <Link to="/notes" className="btn btn-lg">Open my notes</Link>
              <Link to="/about" className="btn btn-lg btn-ghost">Learn more</Link>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="sheet sheet-back" />
            <div className="sheet sheet-mid" />
            <div className="sheet sheet-front">
              <span className="chip chip-subject">Physics</span>
              <h3>Newton's laws of motion</h3>
              <p>An object stays at rest or in uniform motion unless a net force acts on it.</p>
              <span className="line" /><span className="line short" />
            </div>
          </div>
        </div>
      </section>

      <section className="page">
        <div className="grid three">
          <div className="card"><h3>Add and edit</h3><p className="muted">Create notes with a title, subject, category and description. Edit them whenever you learn more.</p></div>
          <div className="card"><h3>Search and filter</h3><p className="muted">Search by title, or narrow the list by subject and category.</p></div>
          <div className="card"><h3>Saved for good</h3><p className="muted">Notes are stored in MongoDB, so they are still there when you come back.</p></div>
        </div>
      </section>
    </>
  );
}
