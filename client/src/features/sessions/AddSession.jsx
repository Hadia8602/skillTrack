import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addSession } from './sessionsSlice.js';
import React from 'react';

const AddSession = () => {
  const [title, setTitle] = useState('');
  const [topic, setTopic] = useState('React');
  const [hours, setHours] = useState('');
  const [notes, setNotes] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const dispatch = useDispatch();

  const isTitleValid = title.trim().length >= 3;
  const isHoursValid = hours >= 1 && hours <= 24;
  const isFormValid = isTitleValid && isHoursValid;

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isFormValid) return;
    
    setIsAdding(true);
    
    try {
      await dispatch(addSession({
        title: title.trim(),
        topic,
        hours: Number(hours),
        notes: notes.trim()
      })).unwrap();
      
      // Reset form
      setTitle('');
      setTopic('React');
      setHours('');
      setNotes('');
    } catch (error) {
      console.error('Failed to add session:', error);
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <div className="add-session-container">
      <h2>Add New Session</h2>
      <form onSubmit={handleSubmit} className="add-session-form">
        <div className="form-group">
          <label>Title (min 3 characters)</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter session title"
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
            placeholder="Enter hours"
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
            placeholder="Add any notes about this session"
            rows="3"
          />
        </div>
        
        <button 
          type="submit" 
          className="add-btn"
          disabled={!isFormValid || isAdding}
        >
          {isAdding ? 'Adding...' : 'Add Session'}
        </button>
      </form>
    </div>
  );
};

export default AddSession;