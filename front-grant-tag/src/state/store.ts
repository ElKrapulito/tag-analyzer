import { configureStore } from '@reduxjs/toolkit';
import grantsReducer from '../features/grants/state/grantsSlice';

export const store = configureStore({
  reducer: {
    grants: grantsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
