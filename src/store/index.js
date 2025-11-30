// src/store/index.js
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import themeReducer from './themeSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,      // ⚠️ yeh key exactly 'auth' hi rahe
    theme: themeReducer,
  },
});
