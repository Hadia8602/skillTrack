import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSessions } from './sessionsSlice.js';
import SessionCard from './SessionCard.jsx';
import AddSession from './AddSession.jsx';
import Loader from '../../components/Loader.jsx';
import React from 'react';

const Sessions = () => {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.sessions);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchSessions());
    }
  }, [status, dispatch]);

  if (status === 'loading') {
    return <Loader />;
  }

  if (status === 'failed') {
    return (
      <div className="error-container">
        <h2>Error Loading Sessions</h2>
        <p>{error}</p>
        <button onClick={() => dispatch(fetchSessions())} className="retry-btn">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="sessions-page">
      <div className="sessions-header">
        <h1>My Learning Sessions</h1>
        <p>{items.length} sessions logged</p>
      </div>
      
      <AddSession />
      
      <div className="sessions-list">
        {items.length === 0 ? (
          <p className="empty-message">
            No sessions yet. Start learning and add your first session!
          </p>
        ) : (
          items.map((session) => (
            <SessionCard key={session._id} session={session} />
          ))
        )}
      </div>
    </div>
  );
};

export default Sessions;