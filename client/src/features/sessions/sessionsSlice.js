import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/api.js";

// Fetch all sessions
export const fetchSessions = createAsyncThunk(
  "sessions/fetchSessions",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/sessions");
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to load sessions"
      );
    }
  }
);

// Add a new session
export const addSession = createAsyncThunk(
  "sessions/addSession",
  async (sessionData, { rejectWithValue }) => {
    try {
      const response = await api.post("/sessions", sessionData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to add session"
      );
    }
  }
);

// Update an existing session
export const updateSession = createAsyncThunk(
  "sessions/updateSession",
  async ({ id, sessionData }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/sessions/${id}`, sessionData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update session"
      );
    }
  }
);

// Delete a session
export const deleteSession = createAsyncThunk(
  "sessions/deleteSession",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/sessions/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete session"
      );
    }
  }
);

const initialState = {
  items: [],
  status: "idle", // idle | loading | succeeded | failed
  error: null,
};

const sessionsSlice = createSlice({
  name: "sessions",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetch
      .addCase(fetchSessions.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchSessions.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchSessions.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      // add
      .addCase(addSession.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(addSession.rejected, (state, action) => {
        state.error = action.payload;
      })
      // update
      .addCase(updateSession.fulfilled, (state, action) => {
        const index = state.items.findIndex(
          (s) => s._id === action.payload._id
        );
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updateSession.rejected, (state, action) => {
        state.error = action.payload;
      })
      // delete
      .addCase(deleteSession.fulfilled, (state, action) => {
        state.items = state.items.filter((s) => s._id !== action.payload);
      })
      .addCase(deleteSession.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export default sessionsSlice.reducer;