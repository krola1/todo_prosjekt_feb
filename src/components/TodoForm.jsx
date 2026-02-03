import { useState } from "react";
import { useTodo } from "../context/TodoContext";

export default function TodoForm() {
  const { addTodo: onAdd } = useTodo();
  const [text, setText] = useState("");

  /// prevents refresh, calls onadd, empties text state
  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(text);
    setText("");
  };
  return (
    <>
      <form onSubmit={handleSubmit} action="">
        <input
          value={text}
          type="text"
          onChange={(e) => setText(e.target.value)}
        />
        <button>Add</button>
      </form>
    </>
  );
}
