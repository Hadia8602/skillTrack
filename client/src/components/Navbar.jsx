import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../features/auth/authSlice';  // ✅ Correct

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          📚 My SkillTrack
        </Link>
        <div className="nav-links">
          {user ? (
            <>
              <Link to="/sessions" className="nav-link">My Sessions</Link>
              <Link to="/dashboard" className="nav-link">My Progress</Link>
              <span className="nav-user">👋 {user.name}</span>
              <button onClick={handleLogout} className="nav-logout-btn">
                Sign Out
              </button>
            </>
          ) : (
            <Link to="/login" className="nav-link">Sign In</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;