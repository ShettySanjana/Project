import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import myListReducer from './slices/myListSlice';
import profileReducer from './slices/profileSlice';
import watchProgressReducer from './slices/watchProgressSlice';
import tmdbReducer from './slices/tmdbSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    myList: myListReducer,
    profile: profileReducer,
    watchProgress: watchProgressReducer,
    tmdb: tmdbReducer,
  },
});
