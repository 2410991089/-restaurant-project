import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Cart from './pages/Cart'
import Reservation from './pages/Reservation'
import About from './pages/About'
import Gallery from './pages/Gallery'
import Profile from './pages/Profile'

export default function App(){
  return (
    <Routes>
      <Route path="/" element={<Home/>} />
      {/* Placeholder routes for other pages */}
      <Route path="/menu" element={<Menu/>} />
      <Route path="/cart" element={<Cart/>} />
      <Route path="/reservation" element={<Reservation/>} />
      <Route path="/profile" element={<Profile/>} />
      <Route path="/about" element={<About/>} />
      <Route path="/gallery" element={<Gallery/>} />
    </Routes>
  )
}








