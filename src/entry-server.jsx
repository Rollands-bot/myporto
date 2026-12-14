import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

// Used at build time only (scripts/prerender.mjs): the page ships with its text in the HTML.
export function render() {
  return renderToString(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
