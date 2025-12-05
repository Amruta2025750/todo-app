import { useState } from "react";
import "./App.css";
import TodoItem from "./components/TodoItem";

function App() {
  // state for list of todos
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React basics", completed: false },
    { id: 2, text: "Practice JavaScript", completed: true },
  ]);

  // state for input value
  const [newTodo, setNewTodo] = useState("");

  // add new todo
  const handleAddTodo = (e) => {
    e.preventDefault();

    const trimmed = newTodo.trim();
    if (!trimmed) return;

    const newItem = {
      id: Date.now(),
      text: trimmed,
      completed: false,
    };

    setTodos((prev) => [...prev, newItem]);
    setNewTodo("");
  };

  // toggle complete / incomplete
  const handleToggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // delete a todo
  const handleDeleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const totalCount = todos.length;
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="app-container">
      <h1 className="app-title">Simple React Todo App</h1>

      <div className="todo-card">
        {/* form */}
        <form className="todo-form" onSubmit={handleAddTodo}>
          <input
            type="text"
            placeholder="Add a new task..."
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            className="todo-input"
          />
          <button type="submit" className="todo-button">
            Add
          </button>
        </form>

        {/* summary */}
        <p className="todo-summary">
          Total: <strong>{totalCount}</strong> | Completed:{" "}
          <strong>{completedCount}</strong>
        </p>

        {/* list */}
        {todos.length === 0 ? (
          <p className="todo-empty">No tasks yet. Add one above 👆</p>
        ) : (
          <div className="todo-list">
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={handleToggleTodo}
                onDelete={handleDeleteTodo}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
