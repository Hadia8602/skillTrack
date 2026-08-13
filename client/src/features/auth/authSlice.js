import { createSlice } from '@reduxjs/toolkit';

// SINGLE USER - Personalized Mode
const SINGLE_USER = {
  id: 1,
  email: 'user@skilltrack.com',
  password: 'password123',
  name: 'My Learning Journey'
};

// Get user from localStorage
const storedUser = localStorage.getItem('user');
const initialState = {
  user: storedUser ? JSON.parse(storedUser) : null,
  error: null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      const { email, password } = action.payload;
      
      // Check against the single user
      if (email === SINGLE_USER.email && password === SINGLE_USER.password) {
        state.user = SINGLE_USER;
        state.error = null;
        localStorage.setItem('user', JSON.stringify(SINGLE_USER));
      } else {
        state.error = 'Invalid email or password';
      }
    },
    logout: (state) => {
      state.user = null;
      state.error = null;
      localStorage.removeItem('user');
    },
    clearError: (state) => {
      state.error = null;
    }
  }
});

export const { login, logout, clearError } = authSlice.actions;
export default authSlice.reducer;