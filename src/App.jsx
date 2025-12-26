import { useState } from "react";
import "./index.css";

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "NOTE #1", done: false },
    { id: 2, text: "NOTE #2", done: true },
    { id: 3, text: "NOTE #3", done: false },
  ]);

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (newTask.trim() === "") return;

    const newItem = {
      id: Date.now(),
      text: newTask,
      done: false,
    };

    setTasks([...tasks, newItem]);
    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const startEdit = (task) => {
    setEditId(task.id);
    setEditText(task.text);
  };

  const saveEdit = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, text: editText } : t)));
    setEditId(null);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div className="container">
      <h1>TODO LIST</h1>

      <div className="add-box">
        <input
          className="add-input"
          placeholder="Add new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button className="add-btn" onClick={addTask}>
          +
        </button>
      </div>

      {tasks.map((task) => (
          <div >
        <div className="task" key={task.id}>

          <div className="col-1">
            <input
            className="checkbox"
            type="checkbox"
            checked={task.done}
            onChange={() => toggleTask(task.id)}
          />

          {editId === task.id ? (
            <input
              className="edit-input"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              autoFocus
            />
            
          ) : (
            <span className={task.done ? "done" : ""}>{task.text}</span>
          )}
          
          </div>
            
          <div className="buttons">
            {editId === task.id ? (
              <button className="save btn-note" onClick={() => saveEdit(task.id)}>
                <div>💾</div>
              </button>
            ) : (
              <button className="edit btn-note" onClick={() => startEdit(task)}>
                <div>✏️</div>
              </button>
            )}

            <button className="delete btn-note" onClick={() => deleteTask(task.id)}>
              <div>🗑️</div>
            </button>
          
          </div>
          </div>
          <hr />
        </div>

        
        
      ))}
      
    </div>
  );
}
