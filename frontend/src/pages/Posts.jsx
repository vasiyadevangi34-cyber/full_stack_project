import { useEffect, useState } from "react";
import Alert from "../components/Alert.jsx";

const URL = "https://jsonplaceholder.typicode.com/posts";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      try {
        const res = await fetch(URL, { signal: controller.signal });
        if (!res.ok) throw new Error(`The posts service responded with status ${res.status}.`);
        setPosts(await res.json());
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message || "Could not load posts.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    })();
    return () => controller.abort();
  }, []);

  const q = search.trim().toLowerCase();
  const filtered = posts.filter((p) => p.title.toLowerCase().includes(q) || p.body.toLowerCase().includes(q));

  return (
    <section className="page">
      <h1>API posts</h1>
      <p className="lead">Sample posts fetched from the JSONPlaceholder public API.</p>

      <div className="toolbar">
        <input
          type="search"
          aria-label="Search posts"
          placeholder="Search posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <Alert type="error">{error}</Alert>
      {loading && <p className="state">Loading posts...</p>}
      {!loading && !error && filtered.length === 0 && (
        <div className="state card"><h3>No posts found</h3><p className="muted">Try a different search term.</p></div>
      )}

      <div className="grid three">
        {filtered.map((p) => (
          <article key={p.id} className="note-card">
            <span className="chip chip-subject">Post #{p.id}</span>
            <h3>{p.title}</h3>
            <p className="note-desc">{p.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
