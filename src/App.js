import React, { useState, useEffect } from "react";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingNote, setEditingNote] = useState(null);
  const [error, setError] = useState("");

  const API_BASE = "https://notes-app-backend-bxi3.onrender.com";

  // Fetch notes
  useEffect(() => {
    fetch(`${API_BASE}/api/notes`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setNotes(data);
        } else {
          setError("Failed to fetch notes");
        }
      })
      .catch(() => setError("Failed to fetch notes"));
  }, []);

  // Add or Update Note
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !content) {
      alert("Please fill in both fields");
      return;
    }

    try {
      let res;
      if (editingNote) {
        res = await fetch(`${API_BASE}/api/notes/${editingNote._id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, content }),
        });
      } else {
        res = await fetch(`${API_BASE}/api/notes`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, content }),
        });
      }

      const newNote = await res.json();

      if (editingNote) {
        setNotes(notes.map((n) => (n._id === editingNote._id ? newNote : n)));
        setEditingNote(null);
      } else {
        setNotes([...notes, newNote]);
      }

      setTitle("");
      setContent("");
    } catch (error) {
      setError("Something went wrong");
    }
  };

  // Delete Note
  const deleteNote = async (id) => {
    try {
      await fetch(`${API_BASE}/api/notes/${id}`, { method: "DELETE" });
      setNotes(notes.filter((n) => n._id !== id));
    } catch (error) {
      setError("Failed to delete note");
    }
  };

  // Edit Note
  const editNote = (note) => {
    setEditingNote(note);
    setTitle(note.title);
    setContent(note.content);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "auto", padding: "20px" }}>
      <h1>My Notes</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: "100%", marginBottom: "10px", padding: "10px" }}
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={{ width: "100%", marginBottom: "10px", padding: "10px" }}
        />
        <button type="submit" style={{ padding: "10px 20px" }}>
          {editingNote ? "Update Note" : "Add Note"}
        </button>
      </form>

      {notes.length === 0 ? (
        <p>No notes to display</p>
      ) : (
        notes.map((note) => (
          <div
            key={note._id}
            style={{
              border: "1px solid #ccc",
              marginBottom: "10px",
              padding: "10px",
            }}
          >
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <button onClick={() => editNote(note)}>Edit</button>
            <button onClick={() => deleteNote(note._id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;
