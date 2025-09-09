import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css';
import TaskList from './TaskList';

export type Task = {
  id: number;
  text: string;
  completed: boolean;
};

function App() {
  
   const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [editId, setEditId] = useState<number | null>(null); // track editing task

  // Add or Update task
  const addOrUpdateTask = () => {
    if (newTask.trim() === "") return;

    if (editId !== null) {
      // update existing task
      setTasks(
        tasks.map((task) =>
          task.id === editId ? { ...task, text: newTask } : task
        )
      );
      setEditId(null);
    } else {
      // add new task
      const task: Task = {
        id: Date.now(),
        text: newTask,
        completed: false,
      };
      setTasks([...tasks, task]);
    }
    setNewTask("");
  };

  // Toggle complete/incomplete
  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Delete task
  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
    if (editId === id) {
      setEditId(null);
      setNewTask("");
    }
  };

  // Select task to edit
  const startEditTask = (id: number, text: string) => {
    setEditId(id);
    setNewTask(text);
  };

  // Filtered tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true; // all
  });

  return (
    <div className="todo-container">
      <h1>📝 To-Do App</h1>

      {/* Input */}
      <div className="input-section">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter a task..."
        />
        <button onClick={addOrUpdateTask}>
          {editId !== null ? "Update" : "Add"}
        </button>
      </div>

      {/* Filters */}
      <div className="filters">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={filter === "active" ? "active" : ""}
          onClick={() => setFilter("active")}
        >
          Active
        </button>
        <button
          className={filter === "completed" ? "active" : ""}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>

      {/* Task List */}
      <TaskList
        tasks={filteredTasks}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
        startEditTask={startEditTask}
      />

      {tasks.length === 0 && <p className="empty">No tasks yet. Add one! 🚀</p>}
    </div>
  );
};

export default App;
