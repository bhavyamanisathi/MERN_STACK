import React, { useState, useEffect } from 'react';

export default function HooksDemo() {
  const [seconds, setSeconds] = useState(0);

  // useEffect runs code automatically after the component renders
  useEffect(() => {
    const timer = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(timer); // Cleanup
  }, []);

  return (
    <div style={{ padding: '20px', border: '2px solid purple' }}>
      <h1>12.a: Importance of Hooks</h1>
      <p>This timer uses <b>useState</b> to keep time and <b>useEffect</b> to start the clock.</p>
      <h2>Time spent on page: {seconds} seconds</h2>
    </div>
  );
}