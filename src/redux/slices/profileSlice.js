import { createSlice } from '@reduxjs/toolkit';

const loadFromStorage = () => {
  try {
    const stored = localStorage.getItem('netflix_profile');
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

const saveToStorage = (profile) => {
  try {
    if (profile) {
      localStorage.setItem('netflix_profile', JSON.stringify(profile));
    } else {
      localStorage.removeItem('netflix_profile');
    }
  } catch {}
};

const initialState = loadFromStorage();

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setProfile: (state, action) => {
      const p = action.payload;
      const normalized = p ? { ...p, name: p.name != null ? String(p.name).trim() : p.name } : p;
      saveToStorage(normalized);
      return normalized;
    },
    clearProfile: () => {
      saveToStorage(null);
      return null;
    },
  },
});

export const { setProfile, clearProfile } = profileSlice.actions;

export default profileSlice.reducer;
