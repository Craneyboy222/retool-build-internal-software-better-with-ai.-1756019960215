import React from 'react';
import { useRouter } from 'next/router';

const ProductDetail: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-6">Product Detail</h1>
      <p>Details for product with ID: {id}</p>
    </div>
  );
};

export default ProductDetail;