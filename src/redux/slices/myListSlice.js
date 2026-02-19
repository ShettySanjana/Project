import { createSlice } from '@reduxjs/toolkit';

const loadFromStorage = () => {
  try {
    const stored = localStorage.getItem('netflix_myList');
    const parsed = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const saveToStorage = (items) => {
  try {
    localStorage.setItem('netflix_myList', JSON.stringify(items));
  } catch {}
};

const initialState = loadFromStorage();

const myListSlice = createSlice({
  name: 'myList',
  initialState,
  reducers: {
    add: (state, action) => {
      const item = action.payload;
      const exists = state.some(
        (i) => i.id === item.id && i.media_type === item.media_type
      );
      if (!exists) {
        state.push({ ...item, addedAt: Date.now() });
        saveToStorage(state);
      }
    },
    remove: (state, action) => {
      const { id, mediaType } = action.payload;
      const next = state.filter(
        (i) => !(i.id === id && i.media_type === mediaType)
      );
      saveToStorage(next);
      return next;
    },
  },
});

export const { add, remove } = myListSlice.actions;

export const selectHasInList = (state, id, mediaType) =>
  state.myList.some((i) => i.id === id && i.media_type === mediaType);

export default myListSlice.reducer;
