import React, { useState } from 'react';
import './App.css';

function App() {
  const [tasksList, setTasksList] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [editingTaskIndex, setEditingTaskIndex] = useState(null);

  const handleAddOrUpdate = () => {
    if (newTask.trim() === '') return;

    if (editingTaskIndex !== null) {
      const updatedTasks = [...tasksList];
      updatedTasks[editingTaskIndex] = newTask;
      setTasksList(updatedTasks);
      setEditingTaskIndex(null);
    } else {
      setTasksList([...tasksList, newTask]);
    }

    setNewTask('');
  };

  const handleEdit = (index) => {
    setNewTask(tasksList[index]);
    setEditingTaskIndex(index);
  };

  const handleRemove = (index) => {
    const remaining = tasksList.filter((_, i) => i !== index);
    setTasksList(remaining);

    if (editingTaskIndex === index) {
      setEditingTaskIndex(null);
      setNewTask('');
    }
  };

  return (
    <div className="container">
      <h1>My CRUD APP</h1>

      <div className="input-area">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Type your task here"
        />
        <button onClick={handleAddOrUpdate}>
          {editingTaskIndex !== null ? 'Save Task' : 'Add'}
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>No.</th>
            <th>Task</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasksList.map((task, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{task}</td>
              <td>
                <button className="edit-btn" onClick={() => handleEdit(index)}>Edit</button>
                <button className="delete-btn" onClick={() => handleRemove(index)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
