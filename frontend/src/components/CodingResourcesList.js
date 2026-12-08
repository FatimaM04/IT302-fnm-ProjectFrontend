import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CodingResourcesDataService from '../services/codingresourcesDataService';

const CodingResourcesList = () => {
  const [resources, setResources] = useState([]);
  const [searchDescription, setSearchDescription] = useState("");
  const [page, setPage] = useState(0);

  useEffect(() => {
    retrieveResources();
    // Only refetch when the page changes; searches are triggered by the Search button.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const retrieveResources = () => {
    CodingResourcesDataService.getAll(page, searchDescription)
      .then(response => {
        console.log("Data received:", response.data.resources); 
        setResources(response.data.resources);
      })
      .catch(e => {
        console.log(e);
      });
  };

  const handleSearch = () => {
    setPage(0);
    retrieveResources();
  };

  return (
    <div className="container mt-4">
      <h2>Coding Resources</h2>
      
      <div className="input-group mb-3">
        <input 
          type="text" 
          className="form-control" 
          placeholder="Search by description..." 
          value={searchDescription}
          onChange={(e) => setSearchDescription(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleSearch}>Search</button>
      </div>

      <div className="row">
        {resources && resources.map((resource, index) => (
          <div className="col-md-4 mb-3" key={index}>
            <div className="card h-100">
              <img 
                src={resource.image || "https://placehold.co/600x400?text=No+Image"} 
                className="card-img-top" 
                alt="Resource" 
                style={{height: '150px', objectFit: 'cover'}}
              />
              <div className="card-body">
                <h5 className="card-title">
                  {resource.description ? resource.description.substring(0, 50) : "No Description"}...
                </h5>
                <p className="card-text text-muted">
                  {/* Safely check if topics exists before rendering */}
                  {resource.topics ? resource.topics.join(", ") : "No topics listed"}
                </p>
                {/* THIS IS THE FIXED LINE BELOW */}
                <Link to={`/fnm_codingresources/${resource._id}`} className="btn btn-primary">
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CodingResourcesList;