import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import CodingResourcesList from './components/CodingResourcesList';
import CodingResources from './components/CodingResources';

function App() {
  return (
    <div>
      <nav className="navbar navbar-expand navbar-dark bg-dark">
        <div className="navbar-nav mr-auto">
          <li className="nav-item">
            <Link to={"/"} className="nav-link">Coding Resources</Link>
          </li>
        </div>
      </nav>

      <div className="container mt-3">
        <Routes>
          <Route path="/" element={<CodingResourcesList />} />
          <Route path="/codingresources/:id" element={<CodingResources />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;