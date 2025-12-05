function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className="todo-item">
      <label className="todo-left">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span className={todo.completed ? "todo-text done" : "todo-text"}>
          {todo.text}
        </span>
      </label>

      <button className="todo-delete" onClick={() => onDelete(todo.id)}>
        ✖
      </button>
    </div>
  );
}

export default TodoItem;
