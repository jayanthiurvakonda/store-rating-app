import React, { useEffect, useState } from 'react';
import { apiGet, apiPost } from '../api';
import StoreCard from '../components/StoreCard';

export default function StoresList(){
  const [stores,setStores]=useState([]);
  const token = localStorage.getItem('token');

  async function load() {
    const res = await apiGet('/stores', token);
    setStores(res);
  }
  useEffect(()=>{ load(); }, []);

  async function onRate(storeId, rating) {
    const res = await apiPost('/ratings', { store_id: storeId, rating }, token);
    alert(res.message || JSON.stringify(res));
    load();
  }

  return (
    <div>
      <h2>Stores</h2>
      {stores && stores.length ? stores.map(s => <StoreCard key={s.id} store={s} onRate={onRate} />) : <div>No stores</div>}
    </div>
  );
}
