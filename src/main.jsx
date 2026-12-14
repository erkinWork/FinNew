import React from 'react';
import ReactDOM from 'react-dom/client';
import AuthGate from '/home/erkinWork/FinNew/src/AuthGate.jsx';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthGate />
  </React.StrictMode>
);