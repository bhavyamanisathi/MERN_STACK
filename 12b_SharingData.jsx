import React from 'react';

// Child Component receiving data via "props"
function ChildComponent(props) {
  return (
    <div style={{ background: '#f9f9f9', padding: '10px', marginTop: '10px' }}>
      <h3>Child Component</h3>
      <p>Data from Parent: <b>{props.sharedData}</b></p>
    </div>
  );
}

// Parent Component
export default function ParentComponent() {
  const secretCode = "REACT-2026-SUCCESS";

  return (
    <div style={{ padding: '20px', border: '2px solid green' }}>
      <h1>12.b: Sharing Data (Props)</h1>
      <p>The Parent component is sharing a code with the Child below:</p>
      <ChildComponent sharedData={secretCode} />
    </div>
  );
}