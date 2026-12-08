import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios'; // Using raw axios instead of the data service

const CodingResources = ({ user }) => {
  const [resource, setResource] = useState(null);
  const [comments, setComments] = useState([]);
  const { id } = useParams();
  
  // Hardcoding the URL to bypass any .env issues
  const backendUrl = "https://it302-fnm-projectbackend.onrender.com"; 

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
  }, [id]);

  const handleDelete = (commentId) => {
    // 1. Alert to prove the button was clicked
    alert("Delete button clicked for ID: " + commentId); 

    if (window.confirm("Are you sure you want to delete this comment?")) {
      axios.delete(`${backendUrl}/api/v1/fnm/codingresources/comment`, {
        data: { comment_id: commentId, user_id: "fnm" }
      })
      .then((response) => {
        // 2. Alert to show the backend response
        alert("Backend Response: " + JSON.stringify(response.data));
        fetchComments(); 
      })
      .catch(e => {
        // 3. Alert to show if the backend fails
        alert("ERROR: " + (e.response ? JSON.stringify(e.response.data) : e.message));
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
                  
                  {/* Forcing the buttons to show as long as a user is logged in */}
                  {user && (
                    <div>
                      <Link to={`/fnm_codingresources/${id}/editComment/${comment._id}`} className="btn btn-sm btn-warning me-2">Edit</Link>
                      <button 
                        onClick={() => handleDelete(comment._id)} 
                        className="btn btn-sm btn-danger"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          ) : <p className="text-muted">No comments yet.</p>}

          {user ? (
            <Link to={`/fnm_codingresources/${id}/addComment`} className="btn btn-success mb-3">Add a Comment</Link>
          ) : (
            <p className="text-danger">You must be logged in to comment. <Link to="/fnm_login">Login here</Link></p>
          )}
          <Link to="/fnm_codingresources" className="btn btn-secondary d-block mt-3">Back to List</Link>
        </div>
      </div>
    </div>
  );
};

export default CodingResources;