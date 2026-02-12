import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

function parsePrice(v){
  if(typeof v === 'number') return v
  if(!v) return 0
  const num = parseFloat(String(v).replace(/[^0-9.\-]/g, ''))
  return isNaN(num) ? 0 : num
}
function fmt(n){
  const val = Number(n || 0)
  return Number.isInteger(val) ? String(val) : val.toFixed(2)
}

export default function Cart(){
  const key = 'cart'
  const [items, setItems] = useState([])

  useEffect(()=>{ const raw = localStorage.getItem(key) || '[]'; try{ setItems(JSON.parse(raw)) }catch{ setItems([]) } }, [])

  useEffect(()=>{ localStorage.setItem(key, JSON.stringify(items)) }, [items])

  function inc(i){
    const copy = [...items]; copy[i].quantity = (parseInt(copy[i].quantity||1,10)+1); setItems(copy)
  }
  function dec(i){
    const copy = [...items]; copy[i].quantity = Math.max(1, parseInt(copy[i].quantity||1,10)-1); setItems(copy)
  }
  function remove(i){ const copy = [...items]; copy.splice(i,1); setItems(copy) }
  function clearAll(){ if(confirm('Clear all items from cart?')) setItems([]) }

  const total = items.reduce((s,it)=> s + parsePrice(it.price) * Math.max(1, parseInt(it.quantity||1,10)), 0)

  return (
    <div>
      <Header />
      <div style={{padding: '110px 24px'}}>
        <div className="container" style={{maxWidth:980, margin:'0 auto'}}>
          <header style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:18}}>
            <h1 style={{margin:0, color:'#0d2b6b', letterSpacing:1, fontSize:28}}>Your Cart</h1>
            <div style={{display:'flex', gap:10}}>
              <a className="btn secondary" href="/food">Continue shopping</a>
              <button className="btn" onClick={clearAll}>Clear cart</button>
            </div>
          </header>

          <div className="card" style={{padding:18, background:'#fffef9', borderRadius:12}}>
            {!items.length && <div className="empty">Your cart is empty.</div>}
            {items.length>0 && (
              <div>
                <table style={{width:'100%', borderCollapse:'collapse'}}>
                  <thead>
                    <tr>
                      <th style={{textAlign:'left', padding:12}}>Item</th>
                      <th style={{textAlign:'left', padding:12}}>Price</th>
                      <th style={{textAlign:'left', padding:12}}>Qty</th>
                      <th style={{textAlign:'left', padding:12}}>Subtotal</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((it,idx)=>{
                      const price = parsePrice(it.price)
                      const qty = Math.max(1, parseInt(it.quantity||1,10))
                      const sub = price * qty
                      return (
                        <tr key={idx} data-index={idx}>
                          <td style={{padding:12}} className="name">{it.name||'Item'}</td>
                          <td style={{padding:12}} className="price">{fmt(price)}</td>
                          <td style={{padding:12}}>
                            <div className="qty">
                              <button onClick={()=>dec(idx)} className="dec">-</button>
                              <input className="qty-input" value={qty} onChange={(e)=>{ const v=Math.max(1, parseInt(e.target.value||'1',10)); const copy=[...items]; copy[idx].quantity=v; setItems(copy)}} />
                              <button onClick={()=>inc(idx)} className="inc">+</button>
                            </div>
                          </td>
                          <td style={{padding:12}} className="subtotal">{fmt(sub)}</td>
                          <td style={{padding:12}} className="row-actions"><button onClick={()=>remove(idx)} className="btn remove">Remove</button></td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
                <div style={{display:'flex', justifyContent:'space-between', paddingTop:12}}>
                  <div className="total-line">Total: <span className="total">{fmt(total)}</span></div>
                  <button className="btn" onClick={()=>alert('Checkout is not implemented yet.')}>Checkout</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
