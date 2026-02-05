/* eslint-disable react-refresh/only-export-components */

import { createContext, useContext, useState } from "react";

///context creator
const TodoContext = createContext();

//hook for less imports
export const useTodo = () => useContext(TodoContext);

///------------------------------provider for context----------------------------------------------------------------------

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all"); // done/active

  /// checks if text is not an ampty string
  // adds a new object to the end of the array
  const addTodo = (text) => {
    if (text.trim()) {
      setTodos((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          title: text,
          done: false,
        },
      ]);
    }
  };

  // returns a list NOT containing the provided ID
  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));
  };

  /// maps through todos, if id matches itemID, chages done to the opposite.
  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item,
      ),
    );
  };

  //removes completed
  const removeCompleted = () => {
    setTodos((prev) => prev.filter((item) => !item.done));
  };

  /// creates an array based on filter status
  const visibleTodos =
    filter == "active"
      ? todos.filter((item) => !item.done)
      : filter === "done"
        ? todos.filter((item) => item.done)
        : todos;

  /// object for values
  const providerObj = {
    todos,
    visibleTodos,
    setFilter,
    addTodo,
    deleteTodo,
    toggleTodo,
    removeCompleted,
  };
  return (
    <TodoContext.Provider value={providerObj}>{children}</TodoContext.Provider>
  );
};
