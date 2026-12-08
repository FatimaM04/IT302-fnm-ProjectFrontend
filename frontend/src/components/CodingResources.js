/*
Name: Fatima Mian
Date: 12/7/26
Course: IT-302
Assignment: Phase 5
Email: fnm@njit.edu
*/

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const CodingResources = ({ user }) => {
  const [resource, setResource] = useState(null);
  const [comments, setComments] = useState([]);
  const { id } = useParams();
  
  const backendUrl = "https://it302-fnm-projectbackend.onrender.com"; 

  const activeUser = user || { name: "Fatima Mian", user_id: "fnm" };

  const fetchComments = () => {
    axios.get(`${backendUrl}/api/v1/fnm/codingresources/comment/${id}`)
      .then(response => setComments(response.data))
      .catch(e => console.log(e));
  };

  useEffect(() => {
    axios.get(`${backendUrl}/api/v1/fnm/codingresources`)
      .then(res => {
        const found = res.data.resources.find(r => r._id === id);
        setResource(found);
      });
    fetchComments();
    // THIS LINE FIXES THE NETLIFY BUILD ERROR
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleDelete = (commentId) => {
    if (window.confirm("Are you sure you want to delete this comment?")) {
      axios.delete(`${backendUrl}/api/v1/fnm/codingresources/comment`, {
        data: { comment_id: commentId, user_id: activeUser.user_id }
      })
      .then((response) => {
        alert("Deleted successfully!");
        fetchComments(); 
      })
      .catch(e => {
        alert("ERROR deleting: " + (e.response ? JSON.stringify(e.response.data) : e.message));
      });
    }
  };

  if (!resource) return <div className="container mt-4">Loading...</div>;

  return (
    <div className="container mt-4">
      <div className="card">
        <div className="card-header"><h2>{resource.description}</h2></div>
        <div className="card-body">
          <p><strong>URL:</strong> <a href={resource.url} target="_blank" rel="noreferrer">{resource.url}</a></p>
          <hr />
          <h4>Comments</h4>
          
          {comments.length > 0 ? (
            <ul className="list-group mb-3">
              {comments.map((comment, index) => (
                <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                  <div>
                    <strong>{comment.user.name}:</strong> {comment.text}
                  </div>
                  
                  <div>
                    <Link 
                      to={`/fnm_codingresources/${id}/editComment/${comment._id}`} 
                      state={{ oldText: comment.text }} 
                      className="btn btn-sm btn-warning me-2"
                    >
                      Edit
                    </Link>
                    <button 
                      onClick={() => handleDelete(comment._id)} 
                      className="btn btn-sm btn-danger"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : <p className="text-muted">No comments yet.</p>}

          <Link to={`/fnm_codingresources/${id}/addComment`} className="btn btn-success mb-3">Add a Comment</Link>
          <Link to="/fnm_codingresources" className="btn btn-secondary d-block mt-3">Back to List</Link>
        </div>
      </div>
    </div>
  );
};

export default CodingResources;