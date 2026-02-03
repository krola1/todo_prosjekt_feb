import { useTodo } from "../context/TodoContext";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const { visibleTodos } = useTodo();
  return (
    <>
      <ul style={{ listStyle: "none" }}>
        {visibleTodos.map((item) => (
          <TodoItem key={item.id} {...item} />
        ))}
      </ul>
    </>
  );
}
