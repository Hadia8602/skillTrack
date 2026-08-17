import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axiosConfig';

// ===== THUNKS =====

// Fetch all sessions
export const fetchSessions = createAsyncThunk(
  'sessions/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/sessions');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.msg || 'Failed to fetch sessions');
    }
  }
);

// Add a session
export const addSession = createAsyncThunk(
  'sessions/add',
  async (sessionData, { rejectWithValue }) => {
    try {
      const response = await api.post('/sessions', sessionData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.msg || 'Failed to add session');
    }
  }
);

// Update a session
export const updateSession = createAsyncThunk(
  'sessions/update',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/sessions/${id}`, data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.msg || 'Failed to update session');
    }
  }
);

// Delete a session
export const deleteSession = createAsyncThunk(
  'sessions/delete',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/sessions/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.msg || 'Failed to delete session');
    }
  }
);

// ===== SLICE =====

const initialState = {
  items: [],
  loading: false,
  error: null
};

const sessionsSlice = createSlice({
  name: 'sessions',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchSessions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSessions.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchSessions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Add
      .addCase(addSession.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      // Update
      .addCase(updateSession.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item._id === action.payload._id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      // Delete
      .addCase(deleteSession.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item._id !== action.payload);
      });
  }
});

export default sessionsSlice.reducer;