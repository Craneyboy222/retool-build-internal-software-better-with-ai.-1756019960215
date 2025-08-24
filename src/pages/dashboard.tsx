import React from 'react';
import Link from 'next/link';

const Dashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-3 gap-4">
        <Link href="/projects"><a className="block p-4 bg-white rounded shadow hover:bg-gray-50">Projects</a></Link>
        <Link href="/tools"><a className="block p-4 bg-white rounded shadow hover:bg-gray-50">Tools</a></Link>
        <Link href="/connections"><a className="block p-4 bg-white rounded shadow hover:bg-gray-50">Connections</a></Link>
      </div>
    </div>
  );
};

export default Dashboard;