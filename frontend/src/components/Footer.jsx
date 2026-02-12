import React from 'react'

export default function Footer(){
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col logo-col">
          <img src="/assets/white.png" alt="Casa de Amore Logo" className="footer-logo" />
        </div>
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/menu">Menu</a></li>
            <li><a href="/reservation">Reservation</a></li>
            <li><a href="/aboutus">About</a></li>
            <li><a href="/gallery">Gallery</a></li>
            <li><a href="/achievements">Achievements</a></li>
            <li><a href="/upcoming">Upcoming Events</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h3>Opening Hours</h3>
          <ul className="hours">
            <li>Mon - Fri: 11:00 AM - 10:00 PM</li>
            <li>Saturday: 12:00 PM - 11:00 PM</li>
            <li>Sunday: 12:00 PM - 9:00 PM</li>
          </ul>
        </div>
        <div className="footer-col">
          <h3>Follow Us</h3>
          <div className="socials">
            <a href="#"><i className="fa-brands fa-instagram"></i></a>
            <a href="#"><i className="fa-brands fa-facebook"></i></a>
            <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">&copy; {new Date().getFullYear()} Casa de Amore</div>
    </footer>
  )
}
