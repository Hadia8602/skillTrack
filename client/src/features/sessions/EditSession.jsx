import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { updateSession, fetchSessions } from './sessionsSlice';
import React from 'react';

const EditSession = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const sessions = useSelector((state) => state.sessions.items);
  const session = sessions.find((s) => s._id === id);
  
  const [title, setTitle] = useState('');
  const [topic, setTopic] = useState('React');
  const [hours, setHours] = useState('');
  const [notes, setNotes] = useState('');
  const [completed, setCompleted] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    if (!session) {
      dispatch(fetchSessions());
      return;
    }
    
    setTitle(session.title);
    setTopic(session.topic);
    setHours(session.hours.toString());
    setNotes(session.notes || '');
    setCompleted(session.completed || false);
  }, [session, dispatch]);

  const isTitleValid = title.trim().length >= 3;
  const isHoursValid = hours >= 1 && hours <= 24;
  const isFormValid = isTitleValid && isHoursValid;

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isFormValid || !session) return;
    
    setIsUpdating(true);
    
    try {
      await dispatch(updateSession({
        id: session._id,
        sessionData: {
          title: title.trim(),
          topic,
          hours: Number(hours),
          notes: notes.trim(),
          completed
        }
      })).unwrap();
      
      navigate('/sessions');
    } catch (error) {
      console.error('Failed to update session:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  if (!session) {
    return (
      <div className="error-container">
        <h2>Session not found</h2>
        <button onClick={() => navigate('/sessions')} className="back-btn">
          Back to Sessions
        </button>
      </div>
    );
  }

  return (
    <div className="edit-session-container">
      <h2>Edit Session</h2>
      <form onSubmit={handleSubmit} className="edit-session-form">
        <div className="form-group">
          <label>Title (min 3 characters)</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          {title.length > 0 && !isTitleValid && (
            <span className="validation-error">Title must be at least 3 characters</span>
          )}
        </div>
        
        <div className="form-group">
          <label>Topic</label>
          <select value={topic} onChange={(e) => setTopic(e.target.value)} required>
            <option value="React">React</option>
            <option value="Node">Node</option>
            <option value="Database">Database</option>
            <option value="Other">Other</option>
          </select>
        </div>
        
        <div className="form-group">
          <label>Hours (1-24)</label>
          <input
            type="number"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            min="1"
            max="24"
            required
          />
          {hours && !isHoursValid && (
            <span className="validation-error">Hours must be between 1 and 24</span>
          )}
        </div>
        
        <div className="form-group">
          <label>Notes (optional)</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows="3"
          />
        </div>
        
        <div className="form-group checkbox-group">
          <label>
            <input
              type="checkbox"
              checked={completed}
              onChange={(e) => setCompleted(e.target.checked)}
            />
            Completed
          </label>
        </div>
        
        <div className="edit-actions">
          <button 
            type="submit" 
            className="update-btn"
            disabled={!isFormValid || isUpdating}
          >
            {isUpdating ? 'Updating...' : 'Update Session'}
          </button>
          <button 
            type="button" 
            onClick={() => navigate('/sessions')} 
            className="cancel-btn"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditSession;