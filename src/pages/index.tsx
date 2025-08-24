import React from 'react';
import Link from 'next/link';
import Head from 'next/head';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Enterprise Application</title>
      </Head>
      <div className="container mx-auto p-4">
        <h1 className="text-4xl font-bold text-center mb-8">Welcome to Enterprise App</h1>
        <div className="flex justify-center space-x-4">
          <Link href="/dashboard"><a className="text-blue-500 hover:underline">Dashboard</a></Link>
          <Link href="/login"><a className="text-blue-500 hover:underline">Login</a></Link>
        </div>
      </div>
    </div>
  );
};

export default Home;