import { useTodo } from "../context/TodoContext";

export default function TodoItem({ title, done, id }) {
  /// imports toggle and delete function from context
  const { toggleTodo: onToggle, deleteTodo: onDelete } = useTodo();

  return (
    <li style={{ border: "solid white" }}>
      <input type="checkbox" checked={done} onChange={() => onToggle(id)} />
      <span>{title}</span>
      <button onClick={() => onDelete(id)}>Delete</button>
    </li>
  );
}
