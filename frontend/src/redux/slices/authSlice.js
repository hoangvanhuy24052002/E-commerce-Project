// src/redux/slices/authSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api, { getErrorMessage } from '../../utils/api';

const saveUser = (data) => localStorage.setItem('userInfo', JSON.stringify(data));

export const login = createAsyncThunk('auth/login', async ({ email, password }, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/users/login', { email, password });
    saveUser(data);
    return data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// The API registers users with POST /api/users (the old code called /users/register, which doesn't exist)
export const register = createAsyncThunk('auth/register', async ({ name, email, password }, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/users', { name, email, password });
    saveUser(data);
    return data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const logout = createAsyncThunk('auth/logout', async () => {
  localStorage.removeItem('userInfo');
  localStorage.removeItem('cartItems');
  localStorage.removeItem('shippingAddress');
  return null;
});

export const updateUserProfile = createAsyncThunk('auth/updateProfile', async (userData, { rejectWithValue }) => {
  try {
    const { data } = await api.put('/users/profile', userData);
    saveUser(data);
    return data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

const stored = localStorage.getItem('userInfo');
const userInfoFromStorage = stored ? JSON.parse(stored) : null;

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    userInfo: userInfoFromStorage,
    loading: false,
    error: null,
    success: false,
    isAuthenticated: !!userInfoFromStorage,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    const pending = (state) => {
      state.loading = true;
      state.error = null;
      state.success = false;
    };
    const rejected = (state, action) => {
      state.loading = false;
      state.error = action.payload;
    };
    const loggedIn = (state, action) => {
      state.loading = false;
      state.userInfo = action.payload;
      state.isAuthenticated = true;
    };

    builder
      .addCase(login.pending, pending)
      .addCase(login.fulfilled, loggedIn)
      .addCase(login.rejected, rejected)
      .addCase(register.pending, pending)
      .addCase(register.fulfilled, loggedIn)
      .addCase(register.rejected, rejected)
      .addCase(logout.fulfilled, (state) => {
        state.userInfo = null;
        state.isAuthenticated = false;
      })
      .addCase(updateUserProfile.pending, pending)
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.userInfo = action.payload;
        state.success = true;
      })
      .addCase(updateUserProfile.rejected, rejected);
  },
});

export const { clearError } = authSlice.actions;
export default authSlice.reducer;
