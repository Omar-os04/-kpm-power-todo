import { useEffect, useState } from "react";

export default function TodoItem({ item, onToggle, onRemove, onSave }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(item.text);

  // NEW: animation flags
  const [mounted, setMounted] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    // trigger "enter" animation on first render
    const t = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(t);
  }, []);

  function save() {
    onSave(text);
    setEditing(false);
  }

  function cancel() {
    setEditing(false);
    setText(item.text);
  }

  function handleRemove() {
    // trigger "exit" animation, then actually remove after it finishes
    setExiting(true);
    setTimeout(() => onRemove(), 220); // must match CSS transition duration
  }

  const itemStyle = {
    display: "flex",
    alignItems: "center",
    gap: 8,
    background: item.done ? "var(--task-done-bg)" : "var(--task-bg)",
    border: "1px solid var(--border-color)",
    borderRadius: 10,
    padding: 10,
    transition:
      "transform .22s ease, opacity .22s ease, max-height .22s ease, margin .22s ease, padding .22s ease, border-width .22s ease",
    transform: item.done ? "scale(0.98)" : "scale(1)",
  };

  return (
    <li
      className="todo-item"
      data-mounted={mounted}
      data-exiting={exiting}
      style={itemStyle}
    >
      <input
        aria-label={`toggle ${item.text}`}
        type="checkbox"
        checked={item.done}
        onChange={onToggle}
        style={{ cursor: "pointer", width: 18, height: 18 }}
      />

      {editing ? (
        <>
          <input
            aria-label="edit task"
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={{
              flex: 1,
              padding: "8px 10px",
              borderRadius: 8,
              border: "1px solid var(--input-border)",
              background: "var(--input-bg)",
              color: "var(--text-color)",
            }}
          />
          <button onClick={save} style={btn}>Save</button>
          <button onClick={cancel} style={ghost}>Cancel</button>
        </>
      ) : (
        <>
          <span
            style={{
              flex: 1,
              marginLeft: 4,
              color: item.done ? "#d1fae5" : "var(--text-color)",
              textDecoration: item.done ? "line-through" : "none",
              opacity: item.done ? 0.85 : 1,
            }}
          >
            {item.text}
          </span>
          <button onClick={() => setEditing(true)} style={btn}>Edit</button>
        </>
      )}

      <button onClick={handleRemove} style={danger}>Delete</button>
    </li>
  );
}

const btn = {
  padding: "6px 10px",
  borderRadius: 8,
  border: "1px solid var(--border-color)",
  background: "var(--card-color)",
  color: "var(--text-color)",
  cursor: "pointer",
  transition: "background 0.2s ease",
};

const ghost = {
  ...btn,
  background: "var(--input-bg)",
  color: "var(--secondary-text)",
};

const danger = {
  padding: "6px 10px",
  borderRadius: 8,
  border: "1px solid var(--danger-hover)",
  background: "var(--danger-bg)",
  color: "var(--danger-text)",
  cursor: "pointer",
};