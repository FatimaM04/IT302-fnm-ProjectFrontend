import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const CodingResources = () => {
  const [resource, setResource] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    // Using your backend URL from the .env file
    const backendUrl = process.env.REACT_APP_BACKEND_URL;
    axios.get(`${backendUrl}/api/v1/fnm/codingresources`)
      .then(response => {
        // Find the specific resource by ID from the list
        const found = response.data.resources.find(r => r._id === id);
        setResource(found);
      })
      .catch(e => console.log(e));
  }, [id]);

  if (!resource) return <div className="container mt-4">Loading...</div>;

  return (
    <div className="container mt-4">
      <div className="card">
        <div className="card-header">
          <h2>{resource.description}</h2>
        </div>
        <div className="card-body">
          <img src={resource.image} alt="Resource" style={{maxWidth: '300px'}} className="mb-3" />
          <p><strong>URL:</strong> <a href={resource.url} target="_blank" rel="noreferrer">{resource.url}</a></p>
          <p><strong>Topics:</strong> {resource.topics.join(", ")}</p>
          <p><strong>Levels:</strong> {resource.levels.join(", ")}</p>
          <Link to="/" className="btn btn-secondary">Back to List</Link>
        </div>
      </div>
    </div>
  );
};

export default CodingResources;