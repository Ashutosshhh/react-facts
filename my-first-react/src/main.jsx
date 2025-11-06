// main.jsx or index.jsx

import { Fragment } from 'react';
import App from "./App.jsx"
import { createRoot } from 'react-dom/client';
import './index.css';


// 1. Get the root element from the DOM
const container = document.getElementById('root'); 

// 2. Create the root instance
const root = createRoot(container);



// 4. Render the component using the 'root' instance
root.render(
  <App />
);