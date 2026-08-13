import React from 'react';
import { useSelector } from 'react-redux';

const Dashboard = () => {
  const sessions = useSelector((state) => state.sessions.items);
  const user = useSelector((state) => state.auth.user);
  
  const totalSessions = sessions.length;
  const totalHours = sessions.reduce((sum, s) => sum + s.hours, 0);
  const completedSessions = sessions.filter(s => s.completed).length;
  
  const topicCounts = {};
  sessions.forEach(s => {
    topicCounts[s.topic] = (topicCounts[s.topic] || 0) + 1;
  });
  
  const topTopic = Object.keys(topicCounts).length > 0
    ? Object.keys(topicCounts).reduce((a, b) => topicCounts[a] > topicCounts[b] ? a : b)
    : 'None';

  // Calculate average hours per session
  const avgHours = totalSessions > 0 ? (totalHours / totalSessions).toFixed(1) : 0;

  return (
    <div className="dashboard-container">
      <h1> My Learning Dashboard</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
        Welcome back, {user?.name || 'Learner'}! Here's your progress summary.
      </p>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Sessions</h3>
          <p className="stat-number">{totalSessions}</p>
        </div>
        
        <div className="stat-card">
          <h3>Total Hours</h3>
          <p className="stat-number">{totalHours}</p>
        </div>
        
        <div className="stat-card">
          <h3>Completed</h3>
          <p className="stat-number">{completedSessions}</p>
        </div>
        
        <div className="stat-card">
          <h3>Avg Hours/Session</h3>
          <p className="stat-number">{avgHours}</p>
        </div>
        
        <div className="stat-card" style={{ gridColumn: 'span 2' }}>
          <h3> Most Studied Topic</h3>
          <p className="stat-number">{topTopic}</p>
        </div>
      </div>
      
      {sessions.length > 0 && (
        <div className="recent-sessions">
          <h2> Recent Sessions</h2>
          <ul>
            {sessions.slice(0, 5).map(s => (
              <li key={s._id}>
                <strong>{s.title}</strong> - {s.hours} hours 
                {s.completed && '  Completed'}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Dashboard;