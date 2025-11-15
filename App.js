import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import StoresList from './pages/StoresList';
import AdminDashboard from './pages/AdminDashboard';
import OwnerDashboard from './pages/OwnerDashboard';

function App(){
  return (
    <div style={{ padding: 20 }}>
      <nav style={{ marginBottom: 20 }}>
        <Link to="/login">Login</Link> | <Link to="/signup">Signup</Link> | <Link to="/stores">Stores</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/stores" element={<StoresList/>}/>
        <Route path="/admin" element={<AdminDashboard/>}/>
        <Route path="/owner" element={<OwnerDashboard/>}/>
      </Routes>
    </div>
  );
}
export default App;
