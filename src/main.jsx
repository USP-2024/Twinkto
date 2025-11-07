import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import Home from './pages/Home'
import Explore from './pages/Explore'
import Login from './pages/Login'
import Profile from './pages/Profile'
import Register from './pages/Register';
import Landing from "./pages/Landing";
import Professional from "./pages/Professional";
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/" element={<App />} />
        <Route path="/home" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/register" element={<Register />} />
        <Route path="/professional" element={<Professional />} />

      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
