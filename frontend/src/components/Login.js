/*
Name: Fatima Mian
Date: 12/7/26
Course: IT-302
Assignment: Phase 5
Email: fnm@njit.edu
*/

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login({ setUser }) {
  const [name, setName] = useState('');
  const [userId, setUserId] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (name && userId) {
      setUser({ name, user_id: userId });
      navigate('/fnm_codingresources'); // Go back to the list after login
    }
  };

  return (
    <div className="container mt-5">
      <h2>Login</h2>
      <p>You must log in to leave a comment.</p>
      <form onSubmit={handleLogin}>
        <div className="mb-3">
          <label>Name</label>
          <input type="text" className="form-control" onChange={e => setName(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label>User ID (UCID)</label>
          <input type="text" className="form-control" onChange={e => setUserId(e.target.value)} required />
        </div>
        <button type="submit" className="btn btn-primary">Login</button>
      </form>
    </div>
  );
}