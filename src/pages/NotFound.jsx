import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="page-container not-found-page fade-in">
      <AlertTriangle size={80} className="warning-icon" />
      <h1 className="title">404 - Page Not Found</h1>
      <p className="subtitle">Oops! The page you are looking for does not exist.</p>
      
      <Link to="/" className="btn btn-primary mt-4">
        <Home size={20} />
        Return Home
      </Link>
    </div>
  );
};

export default NotFound;
