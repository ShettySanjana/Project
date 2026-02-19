import { createSlice } from '@reduxjs/toolkit';

const loadFromStorage = () => {
  try {
    const stored = localStorage.getItem('netflix_watchProgress');
    const parsed = stored ? JSON.parse(stored) : {};
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
};

const saveToStorage = (progress) => {
  try {
    localStorage.setItem('netflix_watchProgress', JSON.stringify(progress));
  } catch {}
};

const initialState = loadFromStorage();

const watchProgressSlice = createSlice({
  name: 'watchProgress',
  initialState,
  reducers: {
    setProgress: (state, action) => {
      const { contentId, mediaType, time, duration, item } = action.payload;
      const key = `${mediaType}-${contentId}`;
      state[key] = { time, duration, ...item, updatedAt: Date.now() };
      saveToStorage(state);
    },
  },
});

export const { setProgress } = watchProgressSlice.actions;

export const selectProgress = (state, contentId, mediaType) => {
  const key = `${mediaType}-${contentId}`;
  return state.watchProgress[key] || null;
};

export const selectContinueWatching = (state, pool = []) => {
  const progress = state.watchProgress;
  if (!progress || typeof progress !== 'object' || Array.isArray(progress)) return [];
  const safePool = Array.isArray(pool) ? pool : [];
  return Object.entries(progress)
    .filter(([, p]) => p?.time > 60 && p?.duration && p.time < p.duration * 0.9)
    .map(([key, p]) => {
      const [mediaType, id] = key.split('-');
      const item = safePool.find(
        (i) =>
          String(i.imdbID || i.id) === id &&
          (i.media_type || (i.type === 'series' ? 'tv' : 'movie')) === mediaType
      );
      return item ? { ...item, ...p } : null;
    })
    .filter(Boolean)
    .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
    .slice(0, 15);
};

export default watchProgressSlice.reducer;
