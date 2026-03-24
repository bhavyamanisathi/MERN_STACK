import React, { useState } from 'react';

export default function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [item, setItem] = useState("");

  const addItem = () => {
    if (item !== "") {
      setTasks([...tasks, item]);
      setItem(""); // Clear input
    }
  };

  const removeItem = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px' }}>
      <h1>12.c: To-Do List</h1>
      <input 
        type="text" 
        value={item} 
        onChange={(e) => setItem(e.target.value)} 
        placeholder="Add a new task..."
      />
      <button onClick={addItem} style={{ marginLeft: '10px' }}>Add</button>
      
      <ul style={{ marginTop: '20px' }}>
        {tasks.map((t, index) => (
          <li key={index} style={{ marginBottom: '10px' }}>
            {t} 
            <button 
              onClick={() => removeItem(index)} 
              style={{ marginLeft: '20px', color: 'red' }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}