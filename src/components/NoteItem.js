import React from "react";

function NoteItem({ note, onDelete }) {
  return (
    <div className="note-card flex-between">
      <div>
        <h3>{note.title}</h3>
        <p>{note.content}</p>
      </div>
      <button className="button" onClick={() => onDelete(note._id)}>Delete</button>
    </div>
  );
}

export default NoteItem;
