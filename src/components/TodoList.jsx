import TodoItem from "./TodoItem";

export default function TodoList({ todos, onToggle, onRemove, onSaveEdit }) {
  if (todos.length === 0) return <p style={{ color: "#888" }}>No tasks yet</p>;
  return (
    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 8 }}>
      {todos.map((t) => (
        <TodoItem
          key={t.id}
          item={t}
          onToggle={() => onToggle(t.id)}
          onRemove={() => onRemove(t.id)}
          onSave={(newText) => onSaveEdit(t.id, newText)}
        />
      ))}
    </ul>
  );
}