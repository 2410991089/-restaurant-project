import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Header({ onOpenLogin, onOpenSignup, onOpenProfile }){
  const [scrolled, setScrolled] = useState(false)
  const [profileName, setProfileName] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    function onScroll(){
      const scroll = window.scrollY || 0
      setScrolled(scroll > 50)
    }
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const logged = localStorage.getItem('isLoggedIn') === 'true'
    setIsLoggedIn(logged)
    const user = JSON.parse(localStorage.getItem('userData') || '{}')
    let first = ''
    if(user && (user.fullName || user.email)){
      first = (user.fullName || user.email.split('@')[0]).split(' ')[0]
      first = first.charAt(0).toUpperCase() + first.slice(1)
    }
    setProfileName(first ? `CIAO! ${first}` : '')
  }, [])

  return (
    <header id="navbar" className={scrolled ? 'scrolled' : ''}>
      <div className="logo">
        <img src="/assets/blue.png" alt="Casa de Amore (blue)" className="logo-img blue-logo" />
        <img src="/assets/white.png" alt="Casa de Amore (white)" className="logo-img white-logo" />
      </div>
      <nav>
        <ul className="nav-links">
          <li className="nav-item tooltip">
            {!isLoggedIn && <a href="#" className="login-btn" onClick={(e)=>{e.preventDefault(); onOpenLogin?.()}}><i className="fa-solid fa-right-to-bracket"></i></a>}
            <span className="tooltip-text">Login</span>
          </li>
          <li className="nav-item tooltip">
            {!isLoggedIn && <a href="#" className="signup-btn" onClick={(e)=>{e.preventDefault(); onOpenSignup?.()}}><i className="fa-solid fa-user-pen"></i></a>}
            <span className="tooltip-text">Signup</span>
          </li>
          <li>
            <Link to="/cart"><i className="fa-solid fa-cart-shopping"></i></Link>
          </li>
          <li id="profile-icon" style={{display: isLoggedIn ? 'inline-flex' : 'none', alignItems:'center', gap:6, cursor:'pointer'}} onClick={(e)=>{e.preventDefault(); onOpenProfile?.()}}>
            <Link to="/profile"><i className="fa-solid fa-user"></i></Link>
            <span id="profile-name" className="profile-text">{profileName}</span>
          </li>
        </ul>
      </nav>
    </header>
  )
}
