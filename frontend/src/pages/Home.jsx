import React, { useEffect, useRef, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

const BLOGS = [
  {
    title: "The Secrets of Perfect Pasta",
    mainImg: "/assets/pasta-3.jpg",
    small1: "/assets/1.png",
    small2: "/assets/blog-1.jpg",
    content: `1. The Flour \nUse '00' flour...`
  },
  // Additional blog entries trimmed for brevity; use same structure as in original site
]

export default function Home(){
  const [showLogin, setShowLogin] = useState(false)
  const [showSignup, setShowSignup] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [blogIndex, setBlogIndex] = useState(null)

  // slider
  const [currentSlide, setCurrentSlide] = useState(0)
  const slides = useRef(null)

  useEffect(() => {
    const interval = setInterval(()=>{
      setCurrentSlide(s => (s+1)%6)
    }, 4000)
    return ()=> clearInterval(interval)
  }, [])

  useEffect(()=>{
    // lock body scroll when blog modal open
    if (blogIndex !== null) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
  }, [blogIndex])

  function openBlog(i){ setBlogIndex(i) }
  function closeBlog(){ setBlogIndex(null) }

  function handleLoginSubmit(e){
    e.preventDefault()
    const form = e.target
    const email = (form.email.value || '').toLowerCase()
    const password = form.password.value || ''
    const users = JSON.parse(localStorage.getItem('users') || '{}')
    const stored = users[email]
    if(!stored){ alert('No account found. Please signup first.'); return }
    if(stored.password !== password){ alert('Incorrect password'); return }
    localStorage.setItem('isLoggedIn','true')
    localStorage.setItem('userData', JSON.stringify(stored))
    setShowLogin(false)
    window.location.reload()
  }

  function handleSignupSubmit(e){
    e.preventDefault()
    const form = e.target
    const fullName = form.fullName.value || ''
    const email = (form.email.value || '').toLowerCase()
    const contact = form.contact.value || ''
    const address = form.address.value || ''
    const password = form.password.value || ''
    if(!email || !password){ alert('Please fill required fields'); return }
    const users = JSON.parse(localStorage.getItem('users') || '{}')
    users[email] = { fullName, email, contact, address, password }
    localStorage.setItem('users', JSON.stringify(users))
    localStorage.setItem('userData', JSON.stringify(users[email]))
    localStorage.setItem('isLoggedIn','true')
    setShowSignup(false)
    window.location.reload()
  }

  return (
    <div>
      <Header onOpenLogin={()=>setShowLogin(true)} onOpenSignup={()=>setShowSignup(true)} onOpenProfile={()=>setShowProfile(true)} />

      <main>
        <section id="hero" className="hero-fidalgo">
          <div className="hero-inner">
            <h1 className="hero-title">Casa de Amore</h1>
            <p className="hero-subtitle">Where passion meets the plate.</p>
            <a href="/menu" className="hero-btn">Explore Menu</a>
            <div className="hero-images">
              <img className="hero-img i1" src="/assets/hero-2.jpg" alt="Dish 1" />
              <img className="hero-img i2" src="/assets/hero-4.jpg" alt="Dish 2" />
              <img className="hero-img i3" src="/assets/hero-3.jpg" alt="Dish 3" />
              <img className="hero-img i4" src="/assets/hero-1.jpg" alt="Dish 4" />
            </div>
          </div>
        </section>

        <section className="intro">
          <div className="intro-inner">
            <h2>Casa de Amore</h2>
            <h3>An Italian Affair with Flavor</h3>
            <p>Step into Casa de Amore, where the charm of Italy comes alive in every detail.</p>
          </div>
        </section>

        <section className="slider">
          {[0,1,2,3,4,5].map((i)=> (
            <div key={i} className={"slide " + (currentSlide===i? 'active':'') }>
              <img src={`/assets/slide-${i+1}.jpg`} alt={"slide"+i} />
              <div className="slide-text">Sample Slide {i+1}</div>
            </div>
          ))}
        </section>

        <section className="blogs">
          <h1>Our Blog</h1>
          <div className="blog-grid">
            {[...Array(8)].map((_,i)=> (
              <article key={i} className="blog-post" onClick={()=>openBlog(i)}>
                <img src={`/assets/blog-${i+1}.jpg`} alt={`blog ${i+1}`} />
                <h3>Blog Post {i+1}</h3>
                <p>Short excerpt for blog post {i+1}.</p>
                <a className="read-more" data-index={i} href="#" onClick={(e)=>{e.preventDefault(); openBlog(i)}}>Read More</a>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />

      {/* LOGIN MODAL */}
      {showLogin && (
        <div id="loginModal" className="modal" style={{display:'block'}} onClick={(e)=>{ if(e.target.classList.contains('modal')) setShowLogin(false)}}>
          <div className="modal-content">
            <span className="close" onClick={()=>setShowLogin(false)} data-close="loginModal">&times;</span>
            <h2 style={{marginBottom:15, color:'#113f67'}}><i>Welcome to Casa De Amore</i><br/><br/>LOGIN</h2>
            <form id="loginForm" onSubmit={handleLoginSubmit}>
              <label>Email</label>
              <input name="email" type="email" placeholder="Enter your email" required />
              <label>Password</label>
              <input name="password" type="password" placeholder="Enter your password" required />
              <button type="submit" className="modal-btn">Login</button>
            </form>
          </div>
        </div>
      )}

      {/* SIGNUP MODAL */}
      {showSignup && (
        <div id="signupModal" className="modal" style={{display:'block'}} onClick={(e)=>{ if(e.target.classList.contains('modal')) setShowSignup(false)}}>
          <div className="modal-content">
            <span className="close" onClick={()=>setShowSignup(false)} data-close="signupModal">&times;</span>
            <h2 style={{marginBottom:15, color:'#113f67'}}><i>Welcome to Casa De Amore</i><br/><br/>SIGNUP</h2>
            <form id="signupForm" onSubmit={handleSignupSubmit}>
              <label>Name</label>
              <input name="fullName" type="text" placeholder="Enter your name" required />
              <label>Email</label>
              <input name="email" type="email" placeholder="Enter your email" required />
              <label>Contact Number</label>
              <input name="contact" type="tel" placeholder="Enter your phone number" required />
              <label>Address</label>
              <input name="address" type="text" placeholder="Enter your address" required />
              <label>Password</label>
              <input name="password" type="password" placeholder="Create a password" required />
              <button type="submit" className="modal-btn">Signup</button>
            </form>
          </div>
        </div>
      )}

      {/* BLOG MODAL */}
      {blogIndex !== null && (
        <div id="blogModal" className="blog-modal" style={{display:'flex'}}>
          <div className="blog-modal-content">
            <span className="close-btn" onClick={closeBlog}>&times;</span>
            <button className="arrow-btn left" onClick={()=>setBlogIndex((blogIndex-1+8)%8)}>&#10094;</button>
            <button className="arrow-btn right" onClick={()=>setBlogIndex((blogIndex+1)%8)}>&#10095;</button>
            <div className="modal-left">
              <img id="modalMainImage" src={`/assets/blog-${blogIndex+1}.jpg`} alt="Main" />
            </div>
            <div className="modal-right">
              <div className="blog-text">
                <h2 id="modalTitle">Blog Post {blogIndex+1}</h2>
                <p id="modalContent">Longer content for blog post {blogIndex+1}.</p>
              </div>
              <div className="small-images">
                <img id="modalSmall1" src={`/assets/1.png`} alt="s1" />
                <img id="modalSmall2" src={`/assets/blog-1.jpg`} alt="s2" />
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}
