import React, { useState } from 'react';
import { apiPost } from '../api';

export default function Signup(){
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [address,setAddress]=useState(''); const [password,setPassword]=useState('');
  async function submit(e){
    e.preventDefault();
    const res = await apiPost('/auth/signup', { name, email, address, password });
    if (res.id) {
      alert('Signup success, please login');
      window.location='/login';
    } else {
      alert(res.message || 'Signup failed');
    }
  }
  return (
    <form onSubmit={submit}>
      <h2>Signup (Normal User)</h2>
      <input required placeholder="Name (20-60 chars)" value={name} onChange={e=>setName(e.target.value)} /><br/>
      <input required placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /><br/>
      <input placeholder="Address" value={address} onChange={e=>setAddress(e.target.value)} /><br/>
      <input required placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /><br/>
      <button>Signup</button>
    </form>
  );
}
