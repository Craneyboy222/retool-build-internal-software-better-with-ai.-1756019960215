import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';
import { Order } from '../../types';
import LoadingSpinner from '../../components/LoadingSpinner';
import Error from '../../components/Error';

const OrderDetailPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      axios.get(`/api/orders/${id}`)
        .then(response => {
          setOrder(response.data);
          setLoading(false);
        })
        .catch(error => {
          setError('Failed to load order details.');
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <Error message={error} />;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Order #{order?.id}</h1>
      <p>Customer: {order?.customerName}</p>
      <p>Status: {order?.status}</p>
      {/* Add more order details here */}
    </div>
  );
};

export default OrderDetailPage;
