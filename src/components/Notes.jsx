import { useState, useEffect } from "react";

export default function Notes({ selectedDate }) {
  const [note, setNote] = useState("");

  useEffect(() => {
    if (selectedDate) {
      const saved = localStorage.getItem("note-" + selectedDate);
      setNote(saved || "");
    }
  }, [selectedDate]);

  const saveNote = () => {
    localStorage.setItem("note-" + selectedDate, note);
    alert("Saved!");
  };

  return (
    <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-xl p-4 rounded-2xl shadow-xl border border-white/30">
      <h2 className="font-bold mb-2 text-gray-800 dark:text-white">
        Notes: {selectedDate || "Select a date"}
      </h2>

      <textarea
        className="w-full p-2 border rounded"
        rows="6"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <button
        onClick={saveNote}
        className="mt-2 px-4 py-2 bg-indigo-600 text-white rounded">
        Save
      </button>
    </div>
  );
}