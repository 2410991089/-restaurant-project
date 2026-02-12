import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import '../styles/profile.css'

export default function Profile(){
  const [userData, setUserData] = useState({})
  const [orderHistory, setOrderHistory] = useState([])
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ fullName:'', email:'', contact:'', address:'', cooking:'', diet:'', allergies:[] })

  useEffect(()=>{
    const ud = JSON.parse(localStorage.getItem('userData')||'{}')
    const oh = JSON.parse(localStorage.getItem('orderHistory')||'[]')
    if(!oh.length) {
      const sample = [ { date:'26 Oct 2025', day:'Sunday', time:'11:30 AM', food1:'Pizza', price1:499, food2:'Pasta', price2:399, reservation:'None', reservationPrice:0 } ]
      localStorage.setItem('orderHistory', JSON.stringify(sample))
      setOrderHistory(sample)
    } else setOrderHistory(oh)
    setUserData(ud)
    setForm({ fullName: ud.fullName||'', email:ud.email||'', contact:ud.contact||'', address:ud.address||'', cooking:ud.cooking||'', diet:ud.diet||'', allergies: ud.allergies||[] })
  }, [])

  function logout(){ localStorage.setItem('isLoggedIn','false'); localStorage.removeItem('orderHistory'); window.location.href='/' }

  function saveEdit(e){ e.preventDefault(); localStorage.setItem('userData', JSON.stringify(form)); setUserData(form); setEditing(false) }

  return (
    <div>
      <Header />
      <main style={{paddingTop:110}}>
        <section className="dashboard">
          <div className="profile-card">
            <img id="profilePhoto" src="/assets/profile.png" alt="Profile Photo" />
            <h2 id="profileName">{userData.fullName || 'User Name'}</h2>
            <p><strong>Email:</strong> <span id="profileEmail">{userData.email||'—'}</span></p>
            <p><strong>Contact:</strong> <span id="profileContact">{userData.contact||'—'}</span></p>
            <p><strong>Address:</strong> <span id="profileAddress">{userData.address||'—'}</span></p>
            <img src="/assets/pizza.jpg" className="pizza-rotate" alt="" />
          </div>

          <div className="right-side">
            <div className="card">
              <h3>Basic Info & Preferences</h3>
              <div className="info-grid">
                <p><strong>Food Allergies:</strong> <span id="profileAllergies">{ (userData.allergies && userData.allergies.length) ? userData.allergies.join(', ') : 'None' }</span></p>
                <p><strong>Dietary Preference:</strong> <span id="prefDiet">{userData.diet||'None'}</span></p>
                <p><strong>Cooking Preference:</strong> <span id="prefPayment">{userData.cooking||'None'}</span></p>
              </div>
            </div>

            <div className="card">
              <h3>History</h3>
              <div id="activityHistory">
                {orderHistory.length===0 && <p>No orders placed yet.</p>}
                {orderHistory.map((order, i)=> (
                  <div className="order-entry" key={i} style={{marginBottom:20}}>
                    <p className="ordered-on">Ordered on: <span className="date">{order.date} {order.day} {order.time}</span></p>
                    {order.food1 && <p className="food-item"><span>{order.food1}</span><span>₹{order.price1}</span></p>}
                    {order.food2 && <p className="food-item"><span>{order.food2}</span><span>₹{order.price2}</span></p>}
                    <p className="total"><span>Total</span><span>₹{(Number(order.price1||0)+Number(order.price2||0)+Number(order.reservationPrice||0))}</span></p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div id="editProfileModal" style={{display: editing? 'flex':'none'}}>
          <form id="editProfileForm" onSubmit={saveEdit}>
            <div className="modal-column">
              <h2 className="modal-section-heading">Basic Info</h2>
              <div className="preference-group">
                <input value={form.fullName} onChange={e=>setForm(f=>({...f, fullName: e.target.value}))} placeholder="Full Name" required />
                <input value={form.email} onChange={e=>setForm(f=>({...f, email: e.target.value}))} placeholder="Email" required />
                <input value={form.contact} onChange={e=>setForm(f=>({...f, contact: e.target.value}))} placeholder="Contact" />
                <input value={form.address} onChange={e=>setForm(f=>({...f, address: e.target.value}))} placeholder="Address" />
              </div>
            </div>
            <div className="modal-column">
              <h2 className="modal-section-heading">Preferences</h2>
              <div className="preference-group">
                <label className="group-heading">Dietary Preference</label>
                <div className="diet-options">
                  <label><input type="radio" name="dietOption" value="Veg" checked={form.diet==='Veg'} onChange={e=>setForm(f=>({...f, diet:'Veg'}))} /> Veg</label>
                  <label><input type="radio" name="dietOption" value="Non-Veg" checked={form.diet==='Non-Veg'} onChange={e=>setForm(f=>({...f, diet:'Non-Veg'}))} /> Non-Veg</label>
                </div>
              </div>
              <div style={{width:'100%', display:'flex', justifyContent:'flex-end', gap:10, marginTop:15}}>
                <button type="submit">Save Changes</button>
                <button type="button" onClick={()=>setEditing(false)}>Cancel</button>
              </div>
            </div>
          </form>
        </div>
      </main>
      <Footer />
      <div style={{position:'fixed', right:20, bottom:20}}>
        <button id="editProfileBtn" className="logout-nav-btn" onClick={()=>setEditing(true)}>Edit Profile</button>
        <button id="logoutBtn" className="logout-nav-btn" onClick={logout}>Logout</button>
      </div>
    </div>
  )
}
