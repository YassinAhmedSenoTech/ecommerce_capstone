import React, { useState, useEffect } from 'react';
import "../ProductList.css";
import axios from 'axios';

export default function ProductList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then((res) => {
        if (Array.isArray(res.data)) {
          setItems(res.data);
        } else {
          console.error("Data received is not an array:", res.data);
          setError("Received unexpected data format from server.");
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load products:", err);
        setError("Could not retrieve products. Make sure the backend is running on port 5000!");
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{ padding: '20px' }}>Loading store items...</div>;
  if (error) return <div style={{ color: 'red', padding: '20px' }}>{error}</div>;

  return (
    <div >
      <h2>Available Products</h2>
      <ul >
        {items.map((item) => (
          <li key={item.id} style={{ margin: '10px 0', padding: '10px', background: '#fff', borderRadius: '4px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <strong>{item.name}</strong> — ${item.price}
          </li>
        ))}
      </ul>
    </div>
  );
}