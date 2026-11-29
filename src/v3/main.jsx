import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import './v3.css'
import AppV3 from './App.jsx'

createRoot(document.getElementById('root')).render(<StrictMode><AppV3 /></StrictMode>)
