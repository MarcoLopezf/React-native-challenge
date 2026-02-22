/**
 * store/index.ts — Redux store configuration and typed hooks
 *
 * The "store" is the single source of truth for all app state in Redux.
 * configureStore sets it up with good defaults (dev tools, thunk middleware, etc.)
 *
 * We also export typed versions of useSelector and useDispatch here so that
 * every component automatically gets correct TypeScript types without
 * having to manually specify them each time.
 */

import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import tasksReducer from './tasksSlice';

// ----- Store creation -----
// configureStore wraps Redux's createStore with sensible defaults:
//   - Automatically adds Redux Thunk middleware (for async actions)
//   - Enables Redux DevTools in development
//   - Combines reducers if you pass an object (each key becomes a state slice)
//
// Here, the store shape will be: { tasks: TasksState }
// The key "tasks" becomes the top-level key in the state tree.
export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
  },
});

// ----- Type exports -----

// RootState: the type of the entire Redux state tree.
// ReturnType<typeof store.getState> automatically infers the shape from your reducers,
// so you never have to manually keep a "global state" type in sync.
export type RootState = ReturnType<typeof store.getState>;

// AppDispatch: the type of the store's dispatch function.
// This includes any middleware types (like thunks) so TypeScript
// knows what kinds of things you can dispatch.
export type AppDispatch = typeof store.dispatch;

// ----- Typed hooks -----
// These are thin wrappers around React-Redux hooks with our app's types baked in.
// Instead of writing useSelector<RootState, Task[]>(...) everywhere,
// you just write useAppSelector(...) and TypeScript knows the state shape.

// useAppDispatch: returns a dispatch function typed to our store.
// Use this instead of plain useDispatch() so dispatching thunks works correctly.
export const useAppDispatch = () => useDispatch<AppDispatch>();

// useAppSelector: a useSelector that already knows the RootState type.
// Accepts a selector function (state) => T and returns T with full type safety.
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
