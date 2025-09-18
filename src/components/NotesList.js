import React, { useEffect, useState } from "react";
import NoteItem from "./NoteItem";

function NotesList({ user, onLogout }) {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const fetchNotes = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/notes");
      const data = await res.json();
      setNotes(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchNotes(); }, []);

  const addNote = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      const newNote = await res.json();
      setNotes([...notes, newNote.note]);
      setTitle(""); setContent("");
    } catch (err) { console.error(err); }
  };

  const deleteNote = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/notes/${id}`, { method: "DELETE" });
      setNotes(notes.filter(n => n._id !== id));
    } catch (err) { console.error(err); }
  };

  return (
    <div className="container">
      <h2>Welcome, {user.username}</h2>
      <button className="button" onClick={onLogout}>Logout</button>

      <div style={{ marginTop: "20px" }}>
        <input
          className="input-field"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="input-field"
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button className="button" onClick={addNote}>Add Note</button>
      </div>

      <div>
        {notes.map((note) => (
          <NoteItem key={note._id} note={note} onDelete={deleteNote} />
        ))}
      </div>
    </div>
  );
}

export default NotesList;
