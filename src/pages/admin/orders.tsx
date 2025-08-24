import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Order } from '../../types';
import LoadingSpinner from '../../components/LoadingSpinner';
import Error from '../../components/Error';

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios.get('/api/orders')
      .then(response => {
        setOrders(response.data);
        setLoading(false);
      })
      .catch(error => {
        setError('Failed to load orders.');
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <Error message={error} />;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Order Management</h1>
      <ul>
        {orders.map(order => (
          <li key={order.id}>Order #{order.id} - {order.status}</li>
        ))}
      </ul>
    </div>
  );
};

export default AdminOrdersPage;
