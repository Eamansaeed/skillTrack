import { createSlice } from "@reduxjs/toolkit";

// Demo users - only used to check the login form.
// The password itself is never saved in Redux or localStorage.
const users = [
  { name: "Ali", email: "student@uog.edu.pk", password: "12345" },
  { name: "Sara", email: "sara@uog.edu.pk", password: "54321" },
];

const storedUser = localStorage.getItem("skilltrack_user");

const initialState = {
  user: storedUser ? JSON.parse(storedUser) : null,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      const { email, password } = action.payload;
      const foundUser = users.find(
        (u) => u.email === email && u.password === password
      );

      if (!foundUser) {
        state.error = "Invalid email or password";
        return;
      }

      const safeUser = { name: foundUser.name, email: foundUser.email };
      state.user = safeUser;
      state.error = null;
      localStorage.setItem("skilltrack_user", JSON.stringify(safeUser));
    },
    logout: (state) => {
      state.user = null;
      state.error = null;
      localStorage.removeItem("skilltrack_user");
    },
    clearAuthError: (state) => {
      state.error = null;
    },
  },
});

export const { login, logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;