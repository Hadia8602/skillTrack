import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { fetchMe } from './features/auth/authSlice';
import ProtectedRoute from './features/auth/ProtectedRoute';
import Login from './features/auth/Login';
import Register from './features/auth/Register';  // ← ADD THIS
import Dashboard from './pages/Dashboard';
import Sessions from './features/sessions/Sessions';
import NotFound from './pages/NotFound';
import Navbar from './components/Navbar';
import './styles/global.css';

function App() {
  const dispatch = useDispatch();
  const { booted } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchMe());
  }, [dispatch]);

  if (!booted) {
    return <div>Loading...</div>;
  }

  return (
    <Router>
      <Navbar />
      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />  {/* ← ADD THIS */}
        <Route path="/" element={<Navigate to="/dashboard" />} />
        
        {/* PROTECTED ROUTES */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        
        <Route path="/sessions" element={
          <ProtectedRoute>
            <Sessions />
          </ProtectedRoute>
        } />
        
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;