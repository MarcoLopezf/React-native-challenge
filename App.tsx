/**
 * App.tsx — Application entry point
 *
 * The Redux Provider wraps the entire app, making the store available
 * to every component via useAppSelector and useAppDispatch.
 * This replaces the old TasksProvider (React Context).
 *
 * Provider is from react-redux — it uses React Context internally
 * but adds Redux-specific optimizations (like only re-rendering
 * components whose selected state actually changed).
 */

import React from 'react';
import { Provider } from 'react-redux';
import { store } from './src/store';
import RootNavigator from './src/navigation/RootNavigator';

const App = (): React.JSX.Element => {
  return (
    <Provider store={store}>
      <RootNavigator />
    </Provider>
  );
};

export default App;
