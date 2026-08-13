import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import React from 'react';

const ProtectedRoute = ({ children }) => {
  const user = useSelector((state) => state.auth.user);
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

export default ProtectedRoute;