import React, { useState } from 'react';

// Sub-component using PROPS
function UserGreeting(props) {
  return <h2 style={{color: 'orange'}}>Welcome, {props.username}!</h2>;
}

function PropsState() {
  // Using STATE
  const [likes, setLikes] = useState(0);

  return (
    <div style={{ textAlign: 'center' }}>
      <h1>10.c: Props and State</h1>
      <UserGreeting username="BCA Student" />
      
      <p>Total Likes: {likes}</p>
      <button onClick={() => setLikes(likes + 1)}>Like 👍</button>
      <button onClick={() => setLikes(0)} style={{marginLeft: '10px'}}>Reset</button>
    </div>
  );
}
export default PropsState;