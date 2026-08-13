import { Link } from 'react-router-dom';
import React from 'react';

const NotFound = () => {
  return (
    <div className="not-found-container">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/sessions" className="back-home-btn">
        Go to Sessions
      </Link>
    </div>
  );
};

export default NotFound;