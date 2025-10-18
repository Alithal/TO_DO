import React, { useState } from 'react'
import './App.css'

export default function App() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')

  const addTask = () => {
    if (!input.trim()) return
    setTasks([...tasks, { id: Date.now(), text: input.trim(), done: false }])
    setInput('')
  }

  const toggleDone = id => {
    setTasks(tasks.map(task => (task.id === id ? { ...task, done: !task.done } : task)))
  }

  const deleteTask = id => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  return (
    <div className="app-container">
      <h1 className="app-title">My To-Do List</h1>

      <div className="input-area">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Add new task..."
          onKeyDown={e => {
            if (e.key === 'Enter') addTask()
          }}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <ul className="task-list">
        {tasks.map(task => (
          <li
            key={task.id}
            className={`task-item ${task.done ? 'done' : ''}`}
          >
            <span
              className="task-text"
              onClick={() => toggleDone(task.id)}
              title="Click to toggle done"
            >
              {task.text}
            </span>
            <div className="task-buttons">
              <button
                onClick={() => toggleDone(task.id)}
                aria-label="Toggle done"
                className="check-btn"
              >
                ✓
              </button>
              <button
                onClick={() => deleteTask(task.id)}
                aria-label="Delete task"
                className="delete-btn"
              >
                ×
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
