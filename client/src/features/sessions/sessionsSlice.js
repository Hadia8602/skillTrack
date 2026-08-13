import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axiosConfig.js';

// Async Thunks
export const fetchSessions = createAsyncThunk(
  'sessions/fetch',
  async () => {
    const response = await api.get('/sessions');
    return response.data;
  }
);

export const addSession = createAsyncThunk(
  'sessions/add',
  async (sessionData) => {
    const response = await api.post('/sessions', sessionData);
    return response.data;
  }
);

export const updateSession = createAsyncThunk(
  'sessions/update',
  async ({ id, sessionData }) => {
    const response = await api.put(`/sessions/${id}`, sessionData);
    return response.data;
  }
);

export const deleteSession = createAsyncThunk(
  'sessions/delete',
  async (id) => {
    await api.delete(`/sessions/${id}`);
    return id;
  }
);

// Initial State
const initialState = {
  items: [],
  status: 'idle', // idle | loading | succeeded | failed
  error: null
};

// Slice
const sessionsSlice = createSlice({
  name: 'sessions',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch Sessions
      .addCase(fetchSessions.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchSessions.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchSessions.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      // Add Session
      .addCase(addSession.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      // Update Session
      .addCase(updateSession.fulfilled, (state, action) => {
        const index = state.items.findIndex(
          (item) => item._id === action.payload._id
        );
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      // Delete Session
      .addCase(deleteSession.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (item) => item._id !== action.payload
        );
      });
  }
});

export default sessionsSlice.reducer;