import React, { useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import '../styles/aboutus.css'

export default function About(){
  useEffect(()=>{
    document.body.classList.add('page-loaded')
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){ entry.target.classList.add('in'); io.unobserve(entry.target) }
      })
    }, {threshold:0.15, rootMargin:'0px 0px -8% 0px'})
    document.querySelectorAll('.reveal').forEach(el=> io.observe(el))
    return ()=>{ document.body.classList.remove('page-loaded') }
  }, [])

  return (
    <div>
      <Header />
      <main style={{paddingTop:110}}>
        <section className="hero">
          <div className="slideshow">
            <div className="slide" style={{backgroundImage:"url('/assets/about1.jpg')"}}></div>
            <div className="slide" style={{backgroundImage:"url('/assets/aah4.webp.jpg')"}}></div>
            <div className="slide" style={{backgroundImage:"url('/assets/aah2.jpg')"}}></div>
            <div className="slide" style={{backgroundImage:"url('/assets/aah3.webp.jpg')"}}></div>
          </div>
          <div className="logo">Casa de Amore <span>ESTD. 2025</span></div>
          <h1>ABOUT US</h1>
        </section>

        <section className="about-section reveal" data-reveal="up">
          <h1>ABOUT US</h1>
          <p>Welcome to <b>Casa de Amore</b>, a culinary haven where nature meets indulgence. Situated in the heart of the city, Casa de Amore is renowned for its commitment to organic cocktails, delightful cuisine, and enchanting interiors.</p>
        </section>

        <section className="features reveal" data-reveal="zoom"><img src="/assets/about4.jpg" alt="" /></section>

        <section className="gallery reveal" data-reveal="up">
          <h1>Gallery</h1>
          <div className="div1">
            <img src="/assets/hero-1.jpg" alt="" style={{height:300}} />
            <img src="/assets/image2.jpg" alt="" />
            <img src="/assets/hero-2.jpg" alt="" style={{height:300}} />
          </div>
        </section>

        <section className="contact-section reveal" data-reveal="up">
          <div className="contact-image"><img src="/assets/wow1.jpg" alt="Romeo Lane" /></div>
          <div className="contact-text">
            <h2>CONTACT CASA DE AMORE</h2>
            <p>For inquiries or reservations, contact Casa de Amore. Reach out by phone at <b>+91 – 1234567890</b> or email at <b>info@casadeamore.com</b>.</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
