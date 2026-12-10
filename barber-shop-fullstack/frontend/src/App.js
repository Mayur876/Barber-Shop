import React, { useState } from 'react';

const API = 'http://localhost:5000/api/appointments';
const services = [{name:'Haircut',price:150},{name:'Beard Styling',price:100},{name:'Hair Styling',price:200}];

export default function App() {
  const [form, setForm] = useState({name:'', phone:'', service:'', date:'', time:''});
  const [message, setMessage] = useState('');
  const change = e => setForm({...form, [e.target.name]:e.target.value});

  async function book(e) {
    e.preventDefault();
    setMessage('Submitting...');
    try {
      const res = await fetch(API, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(form)});
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Booking failed');
      setMessage('Appointment booked successfully!');
      setForm({name:'',phone:'',service:'',date:'',time:''});
    } catch (err) {
      setMessage(err.message + ' — make sure the backend and MongoDB are running.');
    }
  }

  return <div className="app">
    <header className="navbar"><a className="brand" href="#home">✂ Barber Shop</a><nav><a href="#services">Services</a><a href="#booking">Book Now</a></nav></header>
    <main>
      <section id="home" className="hero"><p className="eyebrow">YOUR STYLE. OUR PASSION.</p><h1>Look sharp.<br/><span>Feel confident.</span></h1><p>Professional haircuts and grooming, made easy.</p><a className="button" href="#booking">Book an appointment</a></section>
      <section id="services" className="section"><p className="eyebrow">WHAT WE DO</p><h2>Our Services</h2><div className="cards">{services.map(s=><article className="card" key={s.name}><h3>{s.name}</h3><p>Professional grooming by our barbers.</p><strong>₹{s.price}</strong></article>)}</div></section>
      <section id="booking" className="section booking"><p className="eyebrow">RESERVE YOUR CHAIR</p><h2>Book an appointment</h2><form onSubmit={book}>
        <input name="name" placeholder="Your name" value={form.name} onChange={change} required/>
        <input name="phone" type="tel" placeholder="Mobile number" value={form.phone} onChange={change} required/>
        <select name="service" value={form.service} onChange={change} required><option value="">Choose a service</option>{services.map(s=><option key={s.name} value={s.name}>{s.name} — ₹{s.price}</option>)}</select>
        <div className="row"><input name="date" type="date" value={form.date} onChange={change} required/><input name="time" type="time" value={form.time} onChange={change} required/></div>
        <button className="button" type="submit">Confirm booking</button><p role="status" className="message">{message}</p>
      </form></section>
    </main><footer>© 2026 Barber Shop · All rights reserved</footer>
  </div>;
}
