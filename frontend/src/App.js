/*
Name: Fatima Mian
Date: 12/7/26
Course: IT-302
Assignment: Phase 5
Email: fnm@njit.edu
*/

import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import CodingResourcesList from './components/CodingResourcesList';
import CodingResources from './components/CodingResources';
import Login from './components/Login';           
import AddComment from './components/AddComment'; 

function App() {
  const [user, setUser] = useState(null);

  return (
    <div>
      <nav className="navbar navbar-expand navbar-dark bg-dark">
        <div className="navbar-nav mr-auto">
          <li className="nav-item">
            <Link to={"/fnm_codingresources"} className="nav-link">Coding Resources</Link>
          </li>
          <li className="nav-item">
            {user ? (
              <span className="nav-link text-white">Welcome, {user.name}</span>
            ) : (
              <Link to={"/fnm_login"} className="nav-link">Login</Link>
            )}
          </li>
        </div>
      </nav>

      <div className="container mt-3">
        <Routes>
          <Route path="/" element={<CodingResourcesList />} />
          <Route path="/fnm_login" element={<Login setUser={setUser} />} />
          <Route path="/fnm_codingresources" element={<CodingResourcesList />} />
          <Route path="/fnm_codingresources/:id" element={<CodingResources user={user} />} />
          <Route path="/fnm_codingresources/:id/addComment" element={<AddComment user={user} />} />
          {/* ADDED THIS LINE FOR EDITING */}
          <Route path="/fnm_codingresources/:id/editComment/:commentId" element={<AddComment user={user} />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;