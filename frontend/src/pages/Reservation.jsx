import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import '../styles/reservation.css'

const RESERVATION_FEE = 500

export default function Reservation(){
  const [page, setPage] = useState('reservation') // reservation | cart | checkout | success
  const [guestCount, setGuestCount] = useState(2)
  const [reservationData, setReservationData] = useState({ date:'', time:'', guests:2, requests:'', foodTotal:0 })
  const [paymentMethod, setPaymentMethod] = useState('credit_card')
  const [checkoutFields, setCheckoutFields] = useState({ firstName:'', lastName:'', email:'', phone:'', address:'', city:'', zipCode:'', cardNumber:'', cardName:'', cardExpiry:'', cardCVV:'', upiId:'' })

  useEffect(()=>{
    // load stored user data
    const user = JSON.parse(localStorage.getItem('userData') || '{}')
    if(user){
      const parts = (user.fullName||'').split(' ')
      setCheckoutFields(f => ({ ...f, firstName: parts[0]||'', lastName: parts.slice(1).join(' ')||'', email: user.email||'', phone: user.contact||'', address: user.address||'', zipCode: user.pincode||'', city: user.city||'' }))
    }
  }, [])

  useEffect(()=>{ setReservationData(d=> ({...d, guests: guestCount})) }, [guestCount])

  // slideshow simple
  useEffect(()=>{
    let idx = 0
    const slides = document.querySelectorAll('.reservation-slide')
    function show(){
      slides.forEach(s=> s.classList.remove('active'))
      if(slides[idx]) slides[idx].classList.add('active')
      idx = (idx+1) % slides.length
    }
    if(slides.length) {
      show()
      const t = setInterval(show, 4000)
      return ()=> clearInterval(t)
    }
  }, [])

  function addToCart(){
    if(!reservationData.date || !reservationData.time){ alert('Please choose a date and time for your reservation.'); return }
    setPage('cart')
  }

  function proceedToCheckout(){ setPage('checkout') }

  function confirmReservation(){
    // basic validation
    const required = ['firstName','email','phone','address','city','zipCode','checkoutDate','checkoutTime']
    // we minimal-validate here; keep parity with original site
    const orderId = `RES-${Date.now()}`
    const total = RESERVATION_FEE + (reservationData.foodTotal||0)
    const cartItems = [{ type:'reservation', name:`Table Reservation - ${reservationData.guests} guests`, price: RESERVATION_FEE, quantity:1 }]
    localStorage.setItem('lastOrderId', orderId)
    localStorage.setItem('lastTotal', String(total))
    localStorage.setItem('lastCart', JSON.stringify(cartItems))
    localStorage.setItem('lastPaymentMethod', paymentMethod)
    setTimeout(()=> setPage('success'), 900)
  }

  if(page === 'cart'){
    return (
      <div>
        <Header />
        <div style={{padding:'110px 20px'}}>
          <div className="container">
            <button className="back-btn" onClick={()=>setPage('reservation')}>← Back to Reservation</button>
            <header className="header"><div className="logo">Your Cart</div></header>
            <table className="cart-table">
              <thead><tr><th>Service</th><th>Details</th><th>Quantity</th><th>Total</th></tr></thead>
              <tbody>
                <tr>
                  <td>Table Reservation</td>
                  <td>{reservationData.guests} guests {reservationData.requests ? `• ${reservationData.requests}` : ''}</td>
                  <td>1</td>
                  <td>₹{RESERVATION_FEE}</td>
                </tr>
              </tbody>
            </table>
            <div className="cart-total">
              <div className="total-amount">Total: ₹{RESERVATION_FEE}</div>
              <button className="primary-btn" onClick={proceedToCheckout}>Proceed to Checkout</button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if(page === 'checkout'){
    return (
      <div>
        <Header />
        <div style={{padding:'110px 20px'}}>
          <div className="container">
            <button className="back-btn" onClick={()=>setPage('cart')}>← Back to Cart</button>
            <header className="header"><div className="logo">Checkout</div></header>
            <div className="checkout-form">
              <div className="form-section">
                <h3 className="section-title">Personal Information</h3>
                <div className="form-group">
                  <div className="form-row">
                    <div>
                      <label className="form-label">First Name</label>
                      <input className="form-input" value={checkoutFields.firstName} onChange={(e)=>setCheckoutFields(f=>({...f, firstName:e.target.value}))} />
                    </div>
                    <div>
                      <label className="form-label">Last Name</label>
                      <input className="form-input" value={checkoutFields.lastName} onChange={(e)=>setCheckoutFields(f=>({...f, lastName:e.target.value}))} />
                    </div>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input className="form-input" value={checkoutFields.email} onChange={(e)=>setCheckoutFields(f=>({...f, email:e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input className="form-input" value={checkoutFields.phone} onChange={(e)=>setCheckoutFields(f=>({...f, phone:e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Address</label>
                  <input className="form-input" value={checkoutFields.address} onChange={(e)=>setCheckoutFields(f=>({...f, address:e.target.value}))} />
                </div>
              </div>

              <div className="form-section">
                <h3 className="section-title">Reservation & Payment</h3>
                <div className="form-group">
                  <div className="form-row">
                    <div>
                      <label className="form-label">Reservation Date</label>
                      <input className="form-input" type="date" value={reservationData.date} onChange={(e)=>setReservationData(d=>({...d, date:e.target.value}))} />
                    </div>
                    <div>
                      <label className="form-label">Reservation Time</label>
                      <select className="form-select" value={reservationData.time} onChange={(e)=>setReservationData(d=>({...d, time:e.target.value}))}>
                        <option value="">Select Time</option>
                        <option value="17:00">5:00 PM</option>
                        <option value="17:30">5:30 PM</option>
                        <option value="18:00">6:00 PM</option>
                        <option value="18:30">6:30 PM</option>
                        <option value="19:00">7:00 PM</option>
                        <option value="19:30">7:30 PM</option>
                        <option value="20:00">8:00 PM</option>
                        <option value="20:30">8:30 PM</option>
                        <option value="21:00">9:00 PM</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Number of Guests</label>
                  <input className="form-input" type="number" min={1} max={20} value={guestCount} onChange={(e)=>setGuestCount(Number(e.target.value)||1)} />
                </div>

                <div className="form-group">
                  <label className="form-label">Payment Method</label>
                  <div className="payment-option" onClick={()=>setPaymentMethod('credit_card')}>
                    <input type="radio" name="payment" checked={paymentMethod==='credit_card'} readOnly /> <label>Credit/Debit Card</label>
                  </div>
                  <div id="cardDetails" className={paymentMethod==='credit_card' ? 'payment-details active' : 'payment-details'}>
                    <div className="form-group"><label className="form-label">Card Number</label><input className="form-input" value={checkoutFields.cardNumber} onChange={(e)=>setCheckoutFields(f=>({...f, cardNumber:e.target.value}))} /></div>
                    <div className="form-group"><label className="form-label">Cardholder Name</label><input className="form-input" value={checkoutFields.cardName} onChange={(e)=>setCheckoutFields(f=>({...f, cardName:e.target.value}))} /></div>
                    <div className="card-input-group">
                      <input className="form-input" placeholder="MM/YY" value={checkoutFields.cardExpiry} onChange={(e)=>setCheckoutFields(f=>({...f, cardExpiry:e.target.value}))} />
                      <input className="form-input" placeholder="CVV" value={checkoutFields.cardCVV} onChange={(e)=>setCheckoutFields(f=>({...f, cardCVV:e.target.value}))} />
                    </div>
                  </div>

                  <div className="payment-option" onClick={()=>setPaymentMethod('upi')}>
                    <input type="radio" name="payment" checked={paymentMethod==='upi'} readOnly /> <label>UPI</label>
                  </div>
                  <div id="upiDetails" className={paymentMethod==='upi' ? 'payment-details active' : 'payment-details'}>
                    <div className="form-group"><label className="form-label">UPI ID</label><input className="form-input" value={checkoutFields.upiId} onChange={(e)=>setCheckoutFields(f=>({...f, upiId:e.target.value}))} /></div>
                  </div>

                  <div className="advance-notice"><strong>Advance Booking Fee: ₹500</strong> Will be adjusted in your final bill</div>
                  <div className="form-group"><div className="total-amount">Total Amount: ₹{RESERVATION_FEE}</div></div>
                  <button className="primary-btn" onClick={confirmReservation}>Confirm Reservation</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if(page === 'success'){
    return (
      <div>
        <Header />
        <div style={{paddingTop:120}}>
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h2 className="success-title">Reservation Confirmed!</h2>
            <p className="success-text">Thank you for choosing Casa de Amore! Your table reservation has been successfully confirmed.</p>
            <p className="success-text">We look forward to welcoming you for an unforgettable Italian dining experience.</p>
            <button className="primary-btn" onClick={()=>{ setReservationData({date:'',time:'',guests:2,requests:'',foodTotal:0}); setGuestCount(2); setPage('reservation') }}>Make Another Reservation</button>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div>
      <Header />
      <div style={{padding:'110px 20px'}}>
        <div className="container">
          <header className="header">
            <div className="logo">Casa de Amore</div>
            <p className="subtitle">Reserve Your Table</p>
          </header>

          <div className="reservation-slideshow">
            <div className="reservation-slide active"></div>
            <div className="reservation-slide"></div>
            <div className="reservation-slide"></div>

            <div className="slideshow-indicators">
              <div className="indicator active" onClick={()=>{ /* handled by slideshow effect */ }}></div>
              <div className="indicator"></div>
              <div className="indicator"></div>
            </div>
          </div>

          <div className="reservation-form">
            <h2 className="form-title">Table Reservation</h2>
            <div className="advance-notice"><strong>Advance Booking Fee: ₹500</strong> This amount will be adjusted in your final bill when you dine with us.</div>
            <div className="form-group">
              <label className="form-label">Select Date & Time</label>
              <div className="form-row">
                <input type="date" className="form-input" value={reservationData.date} onChange={(e)=>setReservationData(d=>({...d, date:e.target.value}))} />
                <select className="form-select" value={reservationData.time} onChange={(e)=>setReservationData(d=>({...d, time:e.target.value}))}>
                  <option value="">Select Time</option>
                  <option value="17:00">5:00 PM</option>
                  <option value="17:30">5:30 PM</option>
                  <option value="18:00">6:00 PM</option>
                  <option value="18:30">6:30 PM</option>
                  <option value="19:00">7:00 PM</option>
                  <option value="19:30">7:30 PM</option>
                  <option value="20:00">8:00 PM</option>
                  <option value="20:30">8:30 PM</option>
                  <option value="21:00">9:00 PM</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Number of Guests</label>
              <div className="quantity-controls">
                <button className="qty-btn" onClick={()=>setGuestCount(c=>Math.max(1,c-1))}>-</button>
                <div className="qty-display">{guestCount}</div>
                <button className="qty-btn" onClick={()=>setGuestCount(c=>Math.min(20,c+1))}>+</button>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Special Requests (Optional)</label>
              <input className="form-input" type="text" placeholder="Anniversary dinner, wheelchair access, etc." value={reservationData.requests} onChange={(e)=>setReservationData(d=>({...d, requests:e.target.value}))} />
            </div>

            <button className="primary-btn" type="button" onClick={addToCart}>Add to Cart - ₹500</button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
