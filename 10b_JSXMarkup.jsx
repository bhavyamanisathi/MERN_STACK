import React from 'react';

function JSXMarkup() {
  const teacher = "Gemini";
  const status = "Learning React";

  return (
    <div style={{ border: '2px solid green', padding: '10px' }}>
      <h1>10.b: JSX Markup</h1>
      <p>Hello! I am {teacher}.</p>
      <p>Current Status: <b>{status}</b></p>
      <p>Math in JSX (25 * 4): {25 * 4}</p>
    </div>
  );
}
export default JSXMarkup;