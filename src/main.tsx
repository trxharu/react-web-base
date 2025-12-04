import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const head = createRoot(document.head);
const root = createRoot(document.body);

root.render(
  <StrictMode>
    <App />
  </StrictMode>,
);

export { root, head };