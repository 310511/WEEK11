import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { User, ArrowLeft } from 'lucide-react';

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="page-container fade-in">
      <button className="btn btn-outline back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={18} /> Back
      </button>
      
      <div className="header-section">
        <h1 className="title">User Profile</h1>
        <p className="subtitle">Dynamic Routing Demonstration</p>
      </div>

      <div className="card user-profile">
        <div className="avatar">
          <User size={64} className="avatar-icon" />
        </div>
        <div className="user-info">
          <h2>User ID: {id}</h2>
          <p className="text-muted">This page dynamically reads the ID "{id}" from the URL parameters using `useParams()`.</p>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;
