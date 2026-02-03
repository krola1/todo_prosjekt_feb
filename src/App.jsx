import "./App.css";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoToolbar from "./components/TodoToolbar";

function App() {
  return (
    <>
      <TodoForm />
      <TodoToolbar />
      <TodoList />
    </>
  );
}

export default App;
