import { useTodo } from "../context/TodoContext";

export default function TodoToolbar() {
  const { filter, setFilter, removeCompleted } = useTodo();
  return (
    <>
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="active">Active</option>
        <option value="done">Completed</option>
      </select>

      <button onClick={removeCompleted}>Remove completed </button>
    </>
  );
}
