import React, { useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import '../styles/gallery.css'

export default function Gallery(){
  useEffect(()=>{
    const imgs = document.querySelectorAll('.gallery img')
    imgs.forEach(img => {
      let raf = null
      img.addEventListener('mousemove', e=>{
        const bounds = img.getBoundingClientRect();
        const x = e.clientX - bounds.left; const y = e.clientY - bounds.top;
        const rx = ((y - bounds.height/2) / (bounds.height/2)) * -6;
        const ry = ((x - bounds.width/2) / (bounds.width/2)) * 10;
        if(raf) cancelAnimationFrame(raf)
        raf = requestAnimationFrame(()=> img.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px) scale(1.05)`)
      })
      img.addEventListener('mouseleave', ()=>{ img.style.transition = 'transform .18s ease-out'; img.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)'; setTimeout(()=> img.style.transition = '', 220) })
    })
    // reveal observer
    const io = new IntersectionObserver(entries=>{ entries.forEach(ent=>{ if(ent.isIntersecting){ ent.target.classList.add('active'); io.unobserve(ent.target) } }) }, {threshold: 0.15})
    document.querySelectorAll('.reveal').forEach(el=> io.observe(el))
  }, [])

  return (
    <div>
      <Header />
      <main style={{paddingTop:110}}>
        <section className="hero">
          <div className="menu">☰ Menu</div>
          <div className="logo">Casa de Amore</div>
          <h1>Gallery</h1>
        </section>

        <section className="gallery reveal" data-reveal="up">
          <h1>Gallery</h1>
          <div className="div1">
            <img src="/assets/hero-1.jpg" alt="" />
            <img src="/assets/image2.jpg" alt="" />
            <img src="/assets/hero-2.jpg" alt="" />
          </div>
          <div className="div2">
            <img src="/assets/image5.jpg" alt="" />
            <img src="/assets/image6.jpg" alt="" />
            <img src="/assets/pin3.jpg" alt="" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
