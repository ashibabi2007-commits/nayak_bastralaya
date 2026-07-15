'use client';

import { useEffect, useState } from 'react';

const blank = { name: '', description: '', price: '', category: 'Silk Saree', material: '', color: '', stock: 1, featured: false, image_url: '' };

function Thumb({ src }) {
  return src ? <img className="thumb" src={src} alt="Product" /> : <div className="thumb" />;
}

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(blank);
  const [image, setImage] = useState(null);
  const [status, setStatus] = useState('');
  const [editing, setEditing] = useState(null);

  useEffect(() => { loadProducts(); }, []);

  async function loadProducts() {
    const res = await fetch('/api/products');
    const data = await res.json();
    setProducts(data.products || []);
  }

  function login(e) {
    e.preventDefault();
    if (!password) return;
    setUnlocked(true);
  }

  function fillEdit(product) {
    setEditing(product.id);
    setForm({
      name: product.name || '',
      description: product.description || '',
      price: product.price || '',
      category: product.category || 'Saree',
      material: product.material || '',
      color: product.color || '',
      stock: product.stock || 0,
      featured: Boolean(product.featured),
      image_url: product.image_url || ''
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function addProduct(e) {
    e.preventDefault();
    setStatus(editing ? 'Updating product...' : 'Adding product...');
    try {
      if (editing) {
        const res = await fetch(`/api/products/${editing}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', 'x-admin-password': password },
          body: JSON.stringify(form)
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Update failed');
        setStatus('Product updated successfully.');
      } else {
        const fd = new FormData();
        Object.entries(form).forEach(([k, v]) => fd.append(k, String(v)));
        if (image) fd.append('image', image);
        const res = await fetch('/api/products', { method: 'POST', headers: { 'x-admin-password': password }, body: fd });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Add failed');
        setStatus('Product added successfully.');
      }
      setForm(blank); setImage(null); setEditing(null); await loadProducts();
    } catch (err) {
      setStatus(err.message);
    }
  }

  async function removeProduct(id) {
    if (!confirm('Delete this product?')) return;
    setStatus('Deleting...');
    const res = await fetch(`/api/products/${id}`, { method: 'DELETE', headers: { 'x-admin-password': password } });
    const data = await res.json();
    if (!res.ok) return setStatus(data.error || 'Delete failed');
    setStatus('Product deleted.');
    loadProducts();
  }

  if (!unlocked) {
    return <main className="adminWrap">
      <div className="container">
        <a href="/" className="secondaryBtn">← Back to Website</a>
        <div className="panel" style={{ maxWidth: 480, margin: '32px auto' }}>
          <h1>Owner Admin Login</h1>
          <p className="meta">Default password is Admin@123. Change it in Vercel Environment Variables before final launch.</p>
          <form className="formGrid" onSubmit={login}>
            <input className="input" type="password" placeholder="Admin password" value={password} onChange={e => setPassword(e.target.value)} required />
            <button className="primaryBtn">Login</button>
          </form>
        </div>
      </div>
    </main>;
  }

  return <main className="adminWrap">
    <div className="container">
      <div className="sectionHead">
        <div><h1>Product Admin Panel</h1><p>Owner can add product image, description and price here.</p></div>
        <a href="/" className="secondaryBtn">View Website</a>
      </div>
      <div className="adminGrid">
        <section className="panel">
          <h2>{editing ? 'Edit Product' : 'Add New Product'}</h2>
          <form className="formGrid" onSubmit={addProduct}>
            <input className="input" placeholder="Product Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            <textarea className="textarea" rows="4" placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
            <input className="input" type="number" min="1" placeholder="Price ₹" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required />
            <select className="select" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
              <option>Silk Saree</option>
              <option>Cotton Saree</option>
              <option>Sambalpuri Saree</option>
              <option>Dress Material</option>
              <option>Dupatta</option>
              <option>Other</option>
            </select>
            <input className="input" placeholder="Material e.g. Cotton/Silk" value={form.material} onChange={e => setForm({ ...form, material: e.target.value })} />
            <input className="input" placeholder="Color" value={form.color} onChange={e => setForm({ ...form, color: e.target.value })} />
            <input className="input" type="number" min="0" placeholder="Stock" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} />
            {editing ? <input className="input" placeholder="Image URL" value={form.image_url} onChange={e => setForm({ ...form, image_url: e.target.value })} /> : <input className="input" type="file" accept="image/*" onChange={e => setImage(e.target.files?.[0] || null)} />}
            <label><input type="checkbox" checked={form.featured} onChange={e => setForm({ ...form, featured: e.target.checked })} /> Mark as featured</label>
            <button className="primaryBtn">{editing ? 'Save Changes' : 'Add Product'}</button>
            {editing && <button type="button" className="secondaryBtn" onClick={() => { setEditing(null); setForm(blank); }}>Cancel Edit</button>}
          </form>
          {status && <p className="status">{status}</p>}
          <div className="notice">If adding product fails, Supabase is not connected yet. Follow README setup.</div>
        </section>

        <section className="panel">
          <h2>Current Products</h2>
          <div className="adminList">
            {products.length === 0 ? <p>No products added yet.</p> : products.map(p => (
              <div className="adminItem" key={p.id}>
                <Thumb src={p.image_url} />
                <div><b>{p.name}</b><div className="meta">₹{Number(p.price).toLocaleString('en-IN')} • {p.category}</div></div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button className="secondaryBtn" onClick={() => fillEdit(p)}>Edit</button>
                  <button className="dangerBtn" onClick={() => removeProduct(p.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  </main>;
}
