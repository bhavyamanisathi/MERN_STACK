import React, { useState } from 'react';

export default function Conditional() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>11.a: Conditional Rendering</h1>
      {isLoggedIn ? (
        <h2>Welcome back, Admin! ✅</h2>
      ) : (
        <h2>Please Login to continue. 🔒</h2>
      )}
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>
    </div>
  );
}