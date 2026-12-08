/*
Name: Fatima Mian
Date: 12/7/26
Course: IT-302
Assignment: Phase 5
Email: fnm@njit.edu
*/

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

export default function AddComment({ user }) {
  const [text, setText] = useState('');
  const { id, commentId } = useParams(); 
  const navigate = useNavigate();
  const location = useLocation();
  
  const backendUrl = "https://it302-fnm-projectbackend.onrender.com"; 
  const activeUser = user || { name: "Fatima Mian", user_id: "fnm" };

  useEffect(() => {
    // If we clicked Edit, pre-fill the text box with the old comment
    if (commentId && location.state && location.state.oldText) {
      setText(location.state.oldText);
    }
  }, [commentId, location]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (commentId) {
      // EDIT MODE
      axios.put(`${backendUrl}/api/v1/fnm/codingresources/comment`, {
        comment_id: commentId, user_id: activeUser.user_id, text: text
      }).then(() => {
        alert("Comment updated successfully!");
        navigate(`/fnm_codingresources/${id}`);
      }).catch(e => alert("Error updating."));
    } else {
      // ADD MODE
      axios.post(`${backendUrl}/api/v1/fnm/codingresources/comment`, {
        resource_id: id, user: activeUser, text: text
      }).then(() => {
        alert("Comment added successfully!");
        navigate(`/fnm_codingresources/${id}`);
      }).catch(e => alert("Error adding."));
    }
  };

  return (
    <div className="container mt-4">
      <h3>{commentId ? "Edit Comment" : "Add a Comment"}</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <textarea className="form-control" rows="4" value={text} onChange={e => setText(e.target.value)} required></textarea>
        </div>
        <button type="submit" className="btn btn-success">{commentId ? "Update Comment" : "Submit Comment"}</button>
      </form>
    </div>
  );
}