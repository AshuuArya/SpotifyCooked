import { configureStore } from '@reduxjs/toolkit';
import { spotifyApi } from '../services/spotifyApi';

export const store = configureStore({
  reducer: {
    // Add the generated reducer as a specific top-level slice
    [spotifyApi.reducerPath]: spotifyApi.reducer,
  },
  // Adding the api middleware enables caching, invalidation, polling,
  // and other useful features of `rtk-query`.
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(spotifyApi.middleware),
});
