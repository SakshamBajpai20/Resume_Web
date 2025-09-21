import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../api/api";

export const login = createAsyncThunk("auth/login", async (creds) => {
  const res = await API.post("/auth/login", creds);
  localStorage.setItem("token", res.data.token);
  const me = await API.get("/auth/me");
  return me.data;
});

const authSlice = createSlice({
  name: "auth",
  initialState: { user: null, loading: false, error: null },
  reducers: {
    logout: (state) => {
      state.user = null;
      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
