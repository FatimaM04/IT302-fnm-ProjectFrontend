import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import CodingResourcesDataService from '../services/codingresourcesDataService';

const CodingResources = ({ user }) => {
  const [resource, setResource] = useState(null);
  const [comments, setComments] = useState([]);
  const { id } = useParams();

  // Wrapped in useCallback to fix the Netlify build error
  const fetchComments = useCallback(() => {
    CodingResourcesDataService.getComments(id)
      .then(response => setComments(response.data))
      .catch(e => console.log(e));
  }, [id]);

  useEffect(() => {
    CodingResourcesDataService.getAll(0, null).then(res => {
      const found = res.data.resources.find(r => r._id === id);
      setResource(found);
    });
    fetchComments();
  }, [id, fetchComments]); // Added fetchComments to dependency array

  const handleDelete = (commentId) => {
    if (window.confirm("Are you sure you want to delete this comment?")) {
      CodingResourcesDataService.deleteComment({ comment_id: commentId, user_id: user.user_id })
        .then((response) => {
          console.log("Delete response:", response.data);
          alert("Comment deleted!");
          fetchComments(); 
        })
        .catch(e => {
          console.log(e);
          alert("Error deleting comment. Check console.");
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