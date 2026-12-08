import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import CodingResourcesDataService from '../services/codingresourcesDataService';

export default function AddComment({ user }) {
  const [text, setText] = useState('');
  const { id, commentId } = useParams(); 
  const navigate = useNavigate();

  useEffect(() => {
    if (commentId) {
      CodingResourcesDataService.getComments(id).then(res => {
        const existingComment = res.data.find(c => c._id === commentId);
        if (existingComment) {
          setText(existingComment.text);
        }
      });
    }
  }, [commentId, id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (commentId) {
      // EDIT MODE (PUT)
      CodingResourcesDataService.updateComment({
        comment_id: commentId, user_id: user.user_id, text: text
      }).then(() => {
        alert("Comment updated successfully!");
        navigate(`/fnm_codingresources/${id}`);
      }).catch(e => alert("Error updating. Check backend console."));
    } else {
      // ADD MODE (POST)
      CodingResourcesDataService.createComment({
        resource_id: id, user: user, text: text
      }).then(() => {
        alert("Comment added successfully!");
        navigate(`/fnm_codingresources/${id}`);
      }).catch(e => alert("Error adding. Check backend console."));
    }
  };

  if (!user) return <div className="container mt-4 text-danger"><h3>Please log in first!</h3></div>;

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