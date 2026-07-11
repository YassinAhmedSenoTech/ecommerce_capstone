import React from 'react';
import ProductList from './components/ProductList.jsx';
import "./ProductList.css"; 

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="mb-8 border-b border-gray-200 pb-4">
        <h1 style={{ color: '#Fff' , textAlign: 'center'}}>Storefront</h1>
      </header>
      <main>
        <ProductList />
      </main>
    </div>
  );
}