import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

const Home = () => <h2>🏠 This is the Home Page</h2>;
const Profile = () => <h2>👤 This is the Profile Page</h2>;

export default function Routing() {
  return (
    <BrowserRouter>
      <div style={{ padding: '20px' }}>
        <h1>11.c: React Router</h1>
        <nav>
          <Link to="/">Home</Link> | <Link to="/profile">Profile</Link>
        </nav> 
        <hr />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}