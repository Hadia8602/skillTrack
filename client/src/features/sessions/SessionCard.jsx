import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { deleteSession } from './sessionsSlice.js';
import React from 'react';

const SessionCard = ({ session }) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this session?')) {
      dispatch(deleteSession(session._id));
    }
  };

  const getTopicColor = (topic) => {
    const colors = {
      React: '#61DAFB',
      Node: '#68A063',
      Database: '#47A248',
      Other: '#6C63FF'
    };
    return colors[topic] || '#6C63FF';
  };

  return (
    <div className="session-card">
      <div className="session-header">
        <h3>{session.title}</h3>
        <span 
          className="topic-badge" 
          style={{ backgroundColor: getTopicColor(session.topic) }}
        >
          {session.topic}
        </span>
      </div>
      
      <div className="session-details">
        <div className="session-hours">
          <span className="hours-icon">⏱️</span>
          <span>{session.hours} hours</span>
        </div>
        {session.completed && (
          <span className="completed-badge">✅ Completed</span>
        )}
      </div>
      
      {session.notes && (
        <p className="session-notes">{session.notes}</p>
      )}
      
      <div className="session-actions">
        <Link to={`/sessions/${session._id}/edit`} className="edit-btn">
          Edit
        </Link>
        <button onClick={handleDelete} className="delete-btn">
          Delete
        </button>
      </div>
    </div>
  );
};

export default SessionCard;