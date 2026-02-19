import { createSlice } from '@reduxjs/toolkit';

const loadFromStorage = () => {
  try {
    const stored = localStorage.getItem('netflix_auth');
    if (!stored) return { user: null, token: null };
    const { user, token } = JSON.parse(stored);
    return { user, token };
  } catch {
    return { user: null, token: null };
  }
};

const saveToStorage = (user, token) => {
  try {
    localStorage.setItem('netflix_auth', JSON.stringify({ user, token }));
  } catch (e) {
    console.warn('Could not save auth to localStorage', e);
  }
};

const clearStorage = () => {
  try {
    localStorage.removeItem('netflix_auth');
  } catch {}
};

const initialState = {
  ...loadFromStorage(),
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.loading = false;
      state.error = null;
      state.user = action.payload.user;
      state.token = action.payload.token;
      saveToStorage(action.payload.user, action.payload.token);
    },
    loginFail: (state, action) => {
      state.loading = false;
      state.error = action.payload || 'Invalid email or password';
    },
    registerSuccess: (state, action) => {
      state.loading = false;
      state.error = null;
      state.user = action.payload.user;
      state.token = action.payload.token;
      saveToStorage(action.payload.user, action.payload.token);
    },
    registerFail: (state, action) => {
      state.loading = false;
      state.error = action.payload || 'Registration failed';
    },
    resetPasswordSuccess: (state) => {
      state.loading = false;
      state.error = null;
    },
    resetPasswordFail: (state, action) => {
      state.loading = false;
      state.error = action.payload || 'Email not found';
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.error = null;
      clearStorage();
    },
    updateProfiles: (state, action) => {
      if (state.user) {
        const profiles = (action.payload || []).map((p) =>
          p?.name != null ? { ...p, name: String(p.name).trim() || p.name } : p
        );
        state.user = { ...state.user, profiles };
        saveToStorage(state.user, state.token);
        const users = JSON.parse(localStorage.getItem('netflix_users') || '{}');
        users[state.user.email] = { ...users[state.user.email], profiles };
        localStorage.setItem('netflix_users', JSON.stringify(users));
      }
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFail,
  registerSuccess,
  registerFail,
  resetPasswordSuccess,
  resetPasswordFail,
  logout,
  updateProfiles,
  clearError,
} = authSlice.actions;

export const loginUser = (email, password) => async (dispatch) => {
  dispatch(loginStart());
  await new Promise((r) => setTimeout(r, 500));
  const users = JSON.parse(localStorage.getItem('netflix_users') || '{}');
  const user = Object.values(users).find((u) => u.email === email);
  if (!user || user.password !== password) {
    dispatch(loginFail('Invalid email or password'));
    return false;
  }
  const token = btoa(JSON.stringify({ email, expiry: Date.now() + 86400000 }));
  dispatch(loginSuccess({ user: { ...user, password: undefined }, token }));
  return true;
};

export const registerUser = (email, password, name) => async (dispatch) => {
  dispatch(loginStart());
  await new Promise((r) => setTimeout(r, 500));
  const users = JSON.parse(localStorage.getItem('netflix_users') || '{}');
  if (users[email]) {
    dispatch(registerFail('Email already registered'));
    return false;
  }
  const user = {
    email,
    password,
    name,
    profiles: [{ id: '1', name: name || 'User', avatar: 'default', kidMode: false }],
  };
  users[email] = user;
  localStorage.setItem('netflix_users', JSON.stringify(users));
  const token = btoa(JSON.stringify({ email, expiry: Date.now() + 86400000 }));
  dispatch(registerSuccess({ user: { ...user, password: undefined }, token }));
  return true;
};

export const resetUserPassword = (email) => async (dispatch) => {
  dispatch(loginStart());
  await new Promise((r) => setTimeout(r, 800));
  const users = JSON.parse(localStorage.getItem('netflix_users') || '{}');
  if (!users[email]) {
    dispatch(resetPasswordFail('Email not found'));
    return false;
  }
  dispatch(resetPasswordSuccess());
  return true;
};

export default authSlice.reducer;
