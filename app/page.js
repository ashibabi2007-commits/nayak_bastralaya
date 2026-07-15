'use client';

import { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';

const SHOP = {
  name: 'NAYAK SAMBALPURI BASTRALAYA',
  tagline: 'Manufactured of sambalpuri cotton and silk saree',
  phone: '9337424250',
  address: 'Sindurpank chowk, Dist-Sambalpur, Odisha'
};

function PlaceholderImage({ className = 'productImg' }) {
  return <div className={className}>N</div>;
}

export default function Home() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products')
      .then(r => r.json())
      .then(data => setProducts(data.products || []))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => ['All', ...new Set(products.map(p => p.category).filter(Boolean))], [products]);
  const filtered = useMemo(() => products.filter(p => {
    const text = `${p.name} ${p.description} ${p.category} ${p.material} ${p.color}`.toLowerCase();
    const matchSearch = text.includes(query.toLowerCase());
    const matchCat = category === 'All' || p.category === category;
    return matchSearch && matchCat;
  }), [products, query, category]);
  const featured = products.filter(p => p.featured).slice(0, 3);
  const cartTotal = cart.reduce((sum, item) => sum + Number(item.price) * item.qty, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  function addToCart(product) {
    setCart(prev => {
      const found = prev.find(i => i.id === product.id);
      if (found) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  }

  function changeQty(id, delta) {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i).filter(i => i.qty > 0));
  }

  return (
    <>
      <header className="header">
        <div className="container nav">
          <a className="logo" href="#top">
            <span className="logoMark">NS</span>
            <span>{SHOP.name}<small>{SHOP.tagline}</small></span>
          </a>
          <nav className="navLinks">
            <a href="#products">Products</a>
            <a href="#about">About</a>
            <a href={`tel:${SHOP.phone}`}>Call</a>
            <button className="cartBtn" onClick={() => setCartOpen(true)}>Cart ({cartCount})</button>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container heroGrid">
            <div>
              <span className="badge">Authentic Sambalpuri Sarees • Sambalpur, Odisha</span>
              <h1>Traditional Sambalpuri Cotton & Silk Sarees</h1>
              <p>{SHOP.name} brings beautifully manufactured Sambalpuri cotton and silk sarees with authentic patterns, elegant finishing and trusted local service.</p>
              <div className="heroActions">
                <a href="#products" className="primaryBtn">Shop Collection</a>
                <a href={`https://wa.me/91${SHOP.phone}?text=Hello%20NAYAK%20SAMBALPURI%20BASTRALAYA`} className="secondaryBtn">WhatsApp Enquiry</a>
              </div>
            </div>
            <div className="heroCard" aria-label="Sambalpuri saree design">
              <div className="pattern" />
              <div className="heroProduct">
                <b>New Arrivals</b>
                <p>Owner can add saree images, descriptions and price from the admin panel. Customers can place orders and pay by QR/UPI.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="products">
          <div className="container">
            <div className="sectionHead">
              <div>
                <h2>Shop Products</h2>
                <p>Browse Sambalpuri cotton sarees, silk sarees and latest collections.</p>
              </div>
              <a className="secondaryBtn" href="/admin">Owner Admin</a>
            </div>
            <div className="toolbar">
              <input className="input" placeholder="Search by name, material, color..." value={query} onChange={e => setQuery(e.target.value)} />
              <select className="select" value={category} onChange={e => setCategory(e.target.value)}>
                {categories.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>

            {loading ? <p>Loading products...</p> : filtered.length === 0 ? <p>No products found. Owner can add products from admin panel.</p> : (
              <div className="grid">
                {filtered.map(product => (
                  <article className="productCard" key={product.id}>
                    {product.image_url ? <img className="productImg" src={product.image_url} alt={product.name} /> : <PlaceholderImage />}
                    <div className="productBody">
                      <div className="meta">{product.category} {product.material ? `• ${product.material}` : ''}</div>
                      <div className="productTitle">{product.name}</div>
                      <div className="meta">{product.description?.slice(0, 95)}{product.description?.length > 95 ? '...' : ''}</div>
                      <div className="price">₹{Number(product.price).toLocaleString('en-IN')}</div>
                      <div className="productActions">
                        <button className="secondaryBtn" onClick={() => setSelected(product)}>View</button>
                        <button className="primaryBtn" onClick={() => addToCart(product)}>Add to Cart</button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="section" id="about">
          <div className="container infoCards">
            <div className="infoCard"><h3>Authentic Collection</h3><p>Manufactured Sambalpuri cotton and silk sarees with traditional feel.</p></div>
            <div className="infoCard"><h3>QR Payment</h3><p>Customers can scan UPI QR, pay, then submit transaction details for verification.</p></div>
            <div className="infoCard"><h3>Store Contact</h3><p><b>Phone:</b> {SHOP.phone}<br /><b>Address:</b> {SHOP.address}</p></div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footerGrid">
          <div><h3>{SHOP.name}</h3><p>{SHOP.tagline}</p></div>
          <div><h3>Contact</h3><p>Phone: <a href={`tel:${SHOP.phone}`}>{SHOP.phone}</a><br />WhatsApp: <a href={`https://wa.me/91${SHOP.phone}`}>Chat Now</a></p></div>
          <div><h3>Address</h3><p>{SHOP.address}</p></div>
        </div>
      </footer>

      {cartOpen && <CartDrawer cart={cart} total={cartTotal} onClose={() => setCartOpen(false)} onQty={changeQty} onCheckout={() => { setCartOpen(false); setCheckoutOpen(true); }} />}
      {checkoutOpen && <CheckoutModal cart={cart} total={cartTotal} onClose={() => setCheckoutOpen(false)} onSuccess={() => { setCart([]); setCheckoutOpen(false); }} />}
      {selected && <ProductModal product={selected} onClose={() => setSelected(null)} onAdd={() => addToCart(selected)} />}
    </>
  );
}

function CartDrawer({ cart, total, onClose, onQty, onCheckout }) {
  return <div className="drawer" onClick={onClose}>
    <aside className="drawerPanel" onClick={e => e.stopPropagation()}>
      <div className="sectionHead"><h2>Your Cart</h2><button className="secondaryBtn" onClick={onClose}>Close</button></div>
      {cart.length === 0 ? <p>Your cart is empty.</p> : cart.map(item => (
        <div className="cartItem" key={item.id}>
          {item.image_url ? <img className="thumb" src={item.image_url} alt={item.name} /> : <PlaceholderImage className="thumb" />}
          <div><b>{item.name}</b><div className="meta">₹{Number(item.price).toLocaleString('en-IN')}</div></div>
          <div className="qty"><button onClick={() => onQty(item.id, -1)}>-</button><b>{item.qty}</b><button onClick={() => onQty(item.id, 1)}>+</button></div>
        </div>
      ))}
      <h2>Total: ₹{total.toLocaleString('en-IN')}</h2>
      <button className="primaryBtn" disabled={!cart.length} onClick={onCheckout}>Proceed to QR Payment</button>
    </aside>
  </div>;
}

function CheckoutModal({ cart, total, onClose, onSuccess }) {
  const [qr, setQr] = useState('');
  const [form, setForm] = useState({ customer_name: '', phone: '', address: '', transaction_id: '' });
  const [status, setStatus] = useState('');
  const upiId = process.env.NEXT_PUBLIC_UPI_ID || 'PUT_CLIENT_UPI_ID_HERE';
  const payee = process.env.NEXT_PUBLIC_PAYEE_NAME || SHOP.name;
  const upiLink = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(payee)}&am=${total}&cu=INR&tn=${encodeURIComponent('Order payment to ' + SHOP.name)}`;

  useEffect(() => {
    QRCode.toDataURL(upiLink, { width: 260, margin: 2 }).then(setQr).catch(() => setQr(''));
  }, [upiLink]);

  async function submitOrder(e) {
    e.preventDefault();
    setStatus('Submitting order...');
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, total, items: cart.map(i => ({ id: i.id, name: i.name, price: i.price, qty: i.qty })) })
    });
    const data = await res.json();
    if (!res.ok) return setStatus(data.error || 'Order failed');
    setStatus(`Order placed successfully. Order ID: ${data.order.id}`);
    setTimeout(onSuccess, 1800);
  }

  return <div className="modalBackdrop" onClick={onClose}>
    <div className="modal" onClick={e => e.stopPropagation()}>
      <div className="sectionHead"><h2>Checkout</h2><button className="secondaryBtn" onClick={onClose}>Close</button></div>
      {upiId.includes('PUT_CLIENT_UPI') && <div className="notice">Real UPI ID is not added yet. Add NEXT_PUBLIC_UPI_ID in Vercel environment variables before launch.</div>}
      <div className="checkout">
        <form className="formGrid" onSubmit={submitOrder}>
          <input className="input" placeholder="Your Name" value={form.customer_name} onChange={e => setForm({ ...form, customer_name: e.target.value })} required />
          <input className="input" placeholder="Phone Number" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required />
          <textarea className="textarea" placeholder="Delivery Address" rows="4" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} required />
          <input className="input" placeholder="UPI Transaction ID / Reference No. after payment" value={form.transaction_id} onChange={e => setForm({ ...form, transaction_id: e.target.value })} />
          <button className="primaryBtn">Submit Order</button>
          {status && <div className="status">{status}</div>}
        </form>
        <div className="qrBox">
          <h3>Pay ₹{total.toLocaleString('en-IN')}</h3>
          {qr ? <img src={qr} alt="UPI QR Code" /> : <p>QR loading...</p>}
          <p className="meta">Scan QR with PhonePe / Google Pay / Paytm / any UPI app.</p>
          <p><b>UPI ID:</b><br />{upiId}</p>
        </div>
      </div>
    </div>
  </div>;
}

function ProductModal({ product, onClose, onAdd }) {
  return <div className="modalBackdrop" onClick={onClose}>
    <div className="modal" onClick={e => e.stopPropagation()}>
      {product.image_url ? <img className="productImg" src={product.image_url} alt={product.name} /> : <PlaceholderImage />}
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p className="meta">Category: {product.category} {product.material ? `• Material: ${product.material}` : ''} {product.color ? `• Color: ${product.color}` : ''}</p>
      <h2 className="price">₹{Number(product.price).toLocaleString('en-IN')}</h2>
      <div className="heroActions"><button className="primaryBtn" onClick={onAdd}>Add to Cart</button><button className="secondaryBtn" onClick={onClose}>Close</button></div>
    </div>
  </div>;
}
