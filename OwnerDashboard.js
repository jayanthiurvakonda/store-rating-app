import React, { useEffect, useState } from 'react';
import { apiGet } from '../api';

export default function OwnerDashboard(){
  const token = localStorage.getItem('token');
  const [data,setData]=useState({});

  useEffect(()=>{
    async function load(){
      const stores = await apiGet('/stores', token);
      setData({ stores });
    }
    load();
  },[]);

  return (
    <div>
      <h2>Owner Dashboard (simplified)</h2>
      <div>Use API /owner/my-store/ratings in backend for full feature (similar pattern)</div>
      <ul>{data.stores?.map(s=> <li key={s.id}>{s.name} - Overall: {Number(s.overall_rating).toFixed(2)}</li>)}</ul>
    </div>
  );
}
