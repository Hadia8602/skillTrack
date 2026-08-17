import axios from 'axios';

// Create axios instance
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  withCredentials: true,  // ← ADD THIS - sends cookies automatically
  headers: {
    'Content-Type': 'application/json'
  }
});

export default api;