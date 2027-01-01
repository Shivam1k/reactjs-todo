import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function TodoList() {
  const [todos, setTodos] = useState(() => [
    { task: "sample-task", id: uuidv4(), isDone: false },
  ]);
  const [newTodo, setNewTodo] = useState("");

  const addNewTask = (event) => {
    event.preventDefault();

    const task = newTodo.trim();
    if (!task) return;

    setTodos((prevTodos) => [
      ...prevTodos,
      { task, id: uuidv4(), isDone: false },
    ]);
    setNewTodo("");
  };

  const updateTodoValue = (event) => {
    setNewTodo(event.target.value);
  };

  const deleteTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.filter((todo) => todo.id !== id)
    );
  };

  const toggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, isDone: !todo.isDone } : todo
      )
    );
  };

  const markAllDone = () => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => ({ ...todo, isDone: true }))
    );
  };

  return (
    <section
      aria-labelledby="todo-heading"
      style={{
        backgroundColor: "skyblue",
        borderRadius: "30px",
        padding: "40px",
      }}
    >
      <h2 id="todo-heading">Todo List</h2>

      <form onSubmit={addNewTask}>
        <label htmlFor="new-todo">Add a task</label>
        <input
          id="new-todo"
          type="text"
          placeholder="Enter a task"
          value={newTodo}
          onChange={updateTodoValue}
        />
        <button type="submit" disabled={!newTodo.trim()}>
          Add Task
        </button>
      </form>

      <hr />
      <h3>Tasks</h3>

      {todos.length === 0 ? (
        <p>No tasks yet. Add a task to get started.</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <span
                style={
                  todo.isDone
                    ? { textDecoration: "line-through" }
                    : undefined
                }
              >
                {todo.task}
              </span>{" "}
              <button
                type="button"
                onClick={() => deleteTodo(todo.id)}
                aria-label={`Delete ${todo.task}`}
              >
                Delete
              </button>{" "}
              <button
                type="button"
                onClick={() => toggleTodo(todo.id)}
                aria-pressed={todo.isDone}
              >
                {todo.isDone ? "Mark as active" : "Mark as done"}
              </button>
            </li>
          ))}
        </ul>
      )}

      <button
        type="button"
        onClick={markAllDone}
        disabled={todos.length === 0 || todos.every((todo) => todo.isDone)}
      >
        Mark all done
      </button>
    </section>
  );
}
