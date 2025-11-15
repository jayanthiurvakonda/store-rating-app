import React, { useEffect, useState } from 'react';
import { apiGet, apiPost } from '../api';

export default function AdminDashboard(){
  const token = localStorage.getItem('token');
  const [counts,setCounts]=useState({});
  const [users,setUsers]=useState([]);
  const [stores,setStores]=useState([]);

  async function load() {
    setCounts(await apiGet('/admin/dashboard', token));
    setUsers(await apiGet('/admin/users', token));
    setStores(await apiGet('/admin/stores', token));
  }
  useEffect(()=>{ load(); },[]);

  async function addUser(e) {
    e.preventDefault();
    const form = e.target;
    const body = { name: form.name.value, email: form.email.value, address: form.address.value, password: form.password.value, role: form.role.value };
    const res = await apiPost('/admin/users', body, token);
    alert(res.id ? 'User added' : res.message);
    load();
  }

  async function addStore(e) {
    e.preventDefault();
    const form = e.target;
    const body = { name: form.name.value, email: form.email.value, address: form.address.value, owner_id: form.owner_id.value || null };
    const res = await apiPost('/admin/stores', body, token);
    alert(res.id ? 'Store added' : res.message);
    load();
  }

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div>Users: {counts.totalUsers} | Stores: {counts.totalStores} | Ratings: {counts.totalRatings}</div>

      <h3>Add User</h3>
      <form onSubmit={addUser}>
        <input name="name" placeholder="Name (20-60)" /><br/>
        <input name="email" placeholder="Email" /><br/>
        <input name="address" placeholder="Address" /><br/>
        <input name="password" placeholder="Password" /><br/>
        <select name="role"><option value="user">user</option><option value="owner">owner</option><option value="admin">admin</option></select><br/>
        <button>Add User</button>
      </form>

      <h3>Add Store</h3>
      <form onSubmit={addStore}>
        <input name="name" placeholder="Store Name" /><br/>
        <input name="email" placeholder="Email" /><br/>
        <input name="address" placeholder="Address" /><br/>
        <input name="owner_id" placeholder="Owner ID (optional)" /><br/>
        <button>Add Store</button>
      </form>

      <h3>All Users</h3>
      <ul>{users.map(u => <li key={u.id}>{u.name} - {u.email} - {u.role}</li>)}</ul>

      <h3>All Stores</h3>
      <ul>{stores.map(s => <li key={s.id}>{s.name} - {s.address} - Avg: {Number(s.avg_rating).toFixed(2)}</li>)}</ul>
    </div>
  );
}
