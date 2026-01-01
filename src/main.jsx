import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
// Hapus baris import './index.css' jika menyebabkan error 500

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
