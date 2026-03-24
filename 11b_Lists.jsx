import React from 'react';

export default function Lists() {
  const tasks = ["Install Node.js", "Setup Express", "Learn React", "Connect MongoDB"];

  return (
    <div style={{ padding: '20px' }}>
      <h1>11.b: Rendering Lists</h1>
      <ul>
        {tasks.map((task, index) => (
          <li key={index} style={{ marginBottom: '10px' }}>
            Step {index + 1}: {task}
          </li>
        ))}
      </ul>
    </div>
  );
}