import React from 'react';

export default function StoreCard({ store, onRate }) {
  return (
    <div style={{ border:'1px solid #ccc', padding:10, marginBottom:10 }}>
      <h4>{store.name}</h4>
      <div>{store.address}</div>
      <div>Overall Rating: {Number(store.overall_rating).toFixed(2)}</div>
      <div>Your Rating: {store.user_rating || 'Not rated'}</div>
      <button onClick={() => {
        const r = prompt('Rate 1-5', store.user_rating || 5);
        if (r) onRate(store.id, Number(r));
      }}>Rate / Update</button>
    </div>
  );
}
