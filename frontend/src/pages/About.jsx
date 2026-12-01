const features = [
  "Add, view, edit and delete study notes",
  "Organise notes by subject and category",
  "Search notes by title",
  "Notes stored permanently in MongoDB",
  "Form validation with clear error messages",
  "Responsive layout for desktop and mobile",
];

const tech = [
  ["Frontend", "HTML, CSS, JavaScript, React.js, React Router DOM"],
  ["Backend", "Node.js, Express.js"],
  ["Database", "MongoDB with Mongoose"],
  ["Tools", "Postman, Git and GitHub, VS Code, npm, Nodemon"],
];

export default function About() {
  return (
    <section className="page narrow">
      <h1>About MyNotes</h1>
      <p className="lead">
        MyNotes is an Online Notes Management System for students. It helps you create, manage,
        update, view, search and delete your study notes, and keeps them organised by subject and category.
      </p>

      <h2>What it does</h2>
      <ul className="tick-list">
        {features.map((f) => <li key={f}>{f}</li>)}
      </ul>

      <h2>Technologies used</h2>
      <div className="card">
        <dl className="tech">
          {tech.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
