import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter, Routes}from 'react-router-dom'
import { CartProvider } from './Store/context/CartContext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <StrictMode>
      <App />
    </StrictMode>,
  </BrowserRouter>
)

const root=ReactDom.createRoot(document.getElementById('root'))
root.render(
  <CartProvider>
    <Routes>
    <BrowserRouter>
      <App/>
    </BrowserRouter>
    </Routes>
  </CartProvider>
)
