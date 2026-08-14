import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice.js";
import sessionsReducer from "../features/sessions/sessionsSlice.js";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    sessions: sessionsReducer,
  },
});