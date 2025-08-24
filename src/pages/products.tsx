import React from 'react';
import Link from 'next/link';

const Products: React.FC = () => {
  const testProducts = [
    { id: 1, name: 'Product 1', description: 'Description of product 1' },
    { id: 2, name: 'Product 2', description: 'Description of product 2' }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-6">Products</h1>
      <ul>
        {testProducts.map(product => (
          <li key={product.id} className="mb-4 p-4 bg-white rounded shadow">
            <Link href={`/products/${product.id}`}><a className="text-xl font-bold hover:underline">{product.name}</a></Link>
            <p>{product.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Products;