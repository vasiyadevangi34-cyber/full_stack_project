// Small wrapper around fetch for the Express backend.
const BASE = (import.meta.env.VITE_API_URL || "") + "/api/notes";

async function request(url, options = {}) {
  let res;
  try {
    res = await fetch(url, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new Error("Cannot reach the server. Check that the backend is running.");
  }
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.message || `Request failed (${res.status})`);
  return json;
}

export const getNotes = () => request(BASE).then((r) => r.data);
export const createNote = (note) =>
  request(BASE, { method: "POST", body: JSON.stringify(note) }).then((r) => r.data);
export const updateNote = (id, note) =>
  request(`${BASE}/${id}`, { method: "PUT", body: JSON.stringify(note) }).then((r) => r.data);
export const deleteNote = (id) => request(`${BASE}/${id}`, { method: "DELETE" });
