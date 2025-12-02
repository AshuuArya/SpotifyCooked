import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './app/store';
import router from './router';
import './index.css';
import { AuthProvider } from './contexts/AuthContext';
import { UIProvider } from './contexts/UIContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <AuthProvider>
        <UIProvider>
          <RouterProvider router={router} />
        </UIProvider>
      </AuthProvider>
    </Provider>
  </React.StrictMode>
);