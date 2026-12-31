import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Ghost, Goods } from './Goods'
import Landscape from './Landscape'
import './style.css'

const products = [
  {id:'umbrella', name:'Drizzle Umbrella', price:32, color:'Marigold', category:'Rain gear', description:'A wind-resistant canopy and curved wooden handle for rainy commutes.'},
  {id:'pack', name:'Summit Daypack', price:68, color:'Moss', category:'Bags', description:'A lightweight canvas pack with room for lunch and a spare layer.'},
  {id:'bottle', name:'Alpine Bottle', price:26, color:'Glacier', category:'Accessories', description:'Double-wall insulation keeps drinks cold on long hikes.'},
  {id:'cap', name:'Ridge Cap', price:24, color:'Ember', category:'Accessories', description:'A breathable cotton cap with an adjustable back strap.'}
] as const

type Product = typeof products[number]
type Cart = Partial<Record<Product['id'], number>>

function ProductPage({item, add}: {item:Product, add:()=>void}) {
  const [available, setAvailable] = useState(false)
  return <section className="detail">
    <div className={'tile '+item.id}><Goods id={item.id}/></div>
    <div>
      <small>{item.category}</small>
      <h1>{item.name}</h1>
      <strong>${item.price}</strong>
      <p>{item.description}</p>
      <label>Color
        <select value={available?'stock':'out'} onChange={e=>setAvailable(e.target.value==='stock')}>
          <option value="out">Midnight — Sold out</option>
          <option value="stock">{item.color}</option>
        </select>
      </label>
      <details>
        <summary>More options</summary>
        <button className="primary" disabled={!available} onClick={add}>Add to cart</button>
      </details>
    </div>
  </section>
}

function Checkout() {
  const [error,setError] = useState(false)
  return <>
    <small>Guest checkout</small>
    <h1>Delivery area</h1>
    <p>Check delivery availability using a demo location.</p>
    <form onSubmit={e=>{
      e.preventDefault()
      const code = new FormData(e.currentTarget).get('code')
      if (!/^\d{5}$/.test(String(code))) setError(true)
      else location.hash='complete'
    }}>
      <label>Area code<input name="code" autoComplete="off" inputMode="numeric"/></label>
      {error && <p role="alert">Enter a five-digit ZIP code, like 10001.</p>}
      <button className="primary">Continue</button>
    </form>
  </>
}

function Shop() {
  const [page,setPage] = useState(location.hash.slice(1))
  const [category,setCategory] = useState('All')
  const [cookies,setCookies] = useState<'open'|'closed'|'saved'>('open')
  const [cart,setCart] = useState<Cart>({})
  useEffect(()=>{
    function navigate() {
      setPage(location.hash.slice(1))
      setCookies(prev=>prev==='saved'?prev:'open')
      window.scrollTo(0,0)
    }
    window.addEventListener('hashchange',navigate)
    return ()=>window.removeEventListener('hashchange',navigate)
  },[])
  const item = products.find(p=>p.id===page)
  const count = Object.values(cart).reduce((n,q)=>n+q,0)
  const total = products.reduce((n,p)=>n+p.price*(cart[p.id]??0),0)
  function change(p:Product, delta:number) {
    setCart(old=>({...old,[p.id]:Math.max(0,(old[p.id]??0)+delta)}))
  }
  const catalog = <>
    <section className="hero">
      <Landscape/>
      <div className="copy">
        <small>Field collection &nbsp; / &nbsp; 01</small>
        <h1>Rain or shine.</h1>
        <p>Everyday gear for the great outdoors.</p>
        <button className="primary" onClick={()=>document.querySelector('#shop')?.scrollIntoView()}>Shop collection &nbsp; ↓</button>
      </div>
    </section>
    <div id="shop">
      <h2>Trail essentials</h2>
      <nav>{['All','Rain gear','Bags','Accessories'].map(c=>
        <button key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</nav>
    </div>
    <section className="grid">
      {products.filter(p=>category==='All'||category===p.category).map(p=>
        <a href={'#'+p.id} key={p.id}>
          <div className={'tile '+p.id}><Goods id={p.id}/></div>
          <div className="line"><strong>{p.name}</strong> ${p.price}</div>
          <span>{p.color}</span>
        </a>)}
    </section>
  </>
  const basket = <>
    <h1>Your cart ({count})</h1>
    {!count ? <a href="#" className="primary">Browse products</a> : <>
      {products.map(p=>cart[p.id] ? <div key={p.id} className="row">
        <a className={'tile '+p.id} href={'#'+p.id}><Goods id={p.id}/></a>
        <div><strong>{p.name}</strong><p>{p.color}</p>
          <button aria-label={'Decrease '+p.name} onClick={()=>change(p,-1)}>−</button>
          {cart[p.id]}
          <button aria-label={'Increase '+p.name} onClick={()=>change(p,1)}>+</button>
        </div>
        <strong>${p.price*cart[p.id]!}</strong>
      </div>:null)}
      <h3 className="line">Subtotal <b>${total}</b></h3>
      <a className="primary" href="#account">Checkout</a>
    </>}
  </>
  function content() {
    if (item) return <ProductPage key={item.id} item={item} add={()=>{change(item,1);location.hash='cart'}}/>
    if (!count || page==='cart') return basket
    switch(page) {
      case 'account': return <>
        <h1>Join Ghost Shop</h1>
        <p>Save your favorite gear and track your orders.</p>
        <a className="primary" href="#join">Create account</a>
        <a className="guest" href="#guest">Continue as guest</a>
      </>
      case 'join': return <><h1>Demo store</h1><p>Account creation is unavailable.</p><a href="#account">← Back to checkout</a></>
      case 'guest': return <Checkout/>
      case 'complete': return <><h1>Delivery available</h1><p>Guest checkout complete. No order was placed.</p>
        <a className="primary" href="#" onClick={()=>setCart({})}>Return to shop</a></>
      default: return basket
    }
  }
  return <>
    <header>
      <a className="logo" href="#" onClick={()=>setCategory('All')}><Ghost/>Ghost Shop</a>
      <a className="cart" href="#cart">
        <svg width="22" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M4 7h16l1 15H3ZM8 10V6a4 4 0 018 0v4"/>
        </svg>Cart <b>{count}</b>
      </a>
    </header>
    <main>{!page ? catalog : <>
      <a href="#">← Back to shop</a>
      <div className={item?'':'panel'}>{content()}</div>
    </>}</main>
    {cookies==='open' && <aside aria-label="Cookie preferences">
      <div><strong>Cookies on the trail</strong><br/>We use cookies to improve your shopping experience.</div>
      <button className="primary" onClick={()=>setCookies('saved')}>Accept</button>
      <button aria-label="Close cookie banner" onClick={()=>setCookies('closed')}>×</button>
    </aside>}
  </>
}

createRoot(document.getElementById('root')!).render(<Shop/>)
