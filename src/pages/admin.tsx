import React from 'react';
import Link from 'next/link';

const AdminDashboard = () => {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <ul>
        <li><Link href="/admin/users">User Management</Link></li>
        <li><Link href="/admin/products">Product Management</Link></li>
        <li><Link href="/admin/orders">Order Management</Link></li>
        <li><Link href="/admin/analytics">Analytics</Link></li>
      </ul>
    </div>
  );
};

export default AdminDashboard;
