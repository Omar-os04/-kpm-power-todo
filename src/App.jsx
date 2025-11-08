import { useEffect, useState } from "react";
import TodoList from "./components/TodoList";
import "./index.css";

const uid = () => Math.random().toString(36).slice(2, 9);

export default function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  // Load saved todos (bonus requirement)
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos") || "[]");
    setTodos(saved);
  }, []);

  // Save on change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function addTodo(e) {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    setTodos((prev) => [{ id: uid(), text: t, done: false }, ...prev]);
    setText("");
  }

  function toggleDone(id) {
    setTodos((prev) =>
      prev.map((it) => (it.id === id ? { ...it, done: !it.done } : it))
    );
  }

  function removeTodo(id) {
    setTodos((prev) => prev.filter((it) => it.id !== id));
  }

  function saveEdit(id, newText) {
    const t = newText.trim();
    if (!t) return;
    setTodos((prev) => prev.map((it) => (it.id === id ? { ...it, text: t } : it)));
  }

  return (
    <div
      style={{
        maxWidth: 640,
        margin: "40px auto",
        padding: 24,
        background: "var(--card-color)",
        borderRadius: 12,
        color: "var(--text-color)",
        boxShadow: "0 0 20px rgba(0,0,0,0.4)",
      }}
    >
      <h1 style={{ margin: 0, marginBottom: 16, textAlign: "center" }}>To-Do</h1>

      <form
        onSubmit={addTodo}
        style={{ display: "flex", gap: 8, marginBottom: 16 }}
      >
        <input
          aria-label="Add new task"
          placeholder="Add a task…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{
            flex: 1,
            padding: "10px 12px",
            borderRadius: 8,
            border: "1px solid var(--input-border)",
            background: "var(--input-bg)",
            color: "var(--text-color)",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 14px",
            borderRadius: 8,
            border: "none",
            background: "var(--button-bg)",
            color: "var(--button-text)",
            cursor: "pointer",
          }}
          onMouseOver={(e) =>
            (e.target.style.background = "var(--button-hover)")
          }
          onMouseOut={(e) => (e.target.style.background = "var(--button-bg)")}
        >
          Add
        </button>
      </form>

      <TodoList
        todos={todos}
        onToggle={toggleDone}
        onRemove={removeTodo}
        onSaveEdit={saveEdit}
      />
    </div>
  );
}