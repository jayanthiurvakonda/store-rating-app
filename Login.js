import React, { useState } from 'react';
import { apiPost } from '../api';

export default function Login() {
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  async function submit(e){
    e.preventDefault();
    const res = await apiPost('/auth/login', { email, password });
    if (res.token) {
      localStorage.setItem('token', res.token);
      localStorage.setItem('role', res.role);
      alert('Logged in as ' + res.role);
      if (res.role==='admin') window.location='/admin';
      else if (res.role==='owner') window.location='/owner';
      else window.location='/stores';
    } else {
      alert(res.message || 'Login failed');
    }
  }
  return (
    <form onSubmit={submit}>
      <h2>Login</h2>
      <input required placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /><br/>
      <input required type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} /><br/>
      <button>Login</button>
    </form>
  );
}
