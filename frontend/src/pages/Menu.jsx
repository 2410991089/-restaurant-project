import React, { useEffect } from 'react'
import '../styles/menu.css'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Menu(){
  useEffect(()=>{
    // simple slider init similar to original
    let idx = 0
    const slides = document.querySelectorAll('.slide')
    function show(){
      slides.forEach(s=> s.style.display = 'none')
      if(slides.length){
        idx = (idx % slides.length + slides.length) % slides.length
        slides[idx].style.display = 'block'
        idx++
      }
    }
    show()
    const t = setInterval(show, 2000)
    return ()=> clearInterval(t)
  }, [])

  return (
    <div>
      <Header />
      <div className="container" style={{paddingTop:100}}>
        <nav className="sidebar">
          <div className="logo">
            <img src="/assets/blue.png" alt="Casa de Amore Logo" />
          </div>
          <ul className="nav-links">
            <li><a href="/">HOME</a></li>
            <li><a href="/menu">MENU</a></li>
            <li><a href="/reservation">RESERVATION</a></li>
            <li><a href="/aboutus">ABOUT</a></li>
            <li><a href="/gallery">GALLERY</a></li>
            <li><a href="/upcoming">UPCOMING EVENTS</a></li>
            <li><a href="/achievements">ACHIEVEMENTS</a></li>
          </ul>
        </nav>

        <main className="main-content">
          <div className="slider">
            <div className="slide fade"><img src="/assets/pic6.jpg" alt="Food"/></div>
            <div className="slide fade"><img src="/assets/pic4.jpg" alt="Food"/></div>
            <div className="slide fade"><img src="/assets/pic3.jpg" alt="Food"/></div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  )
}
