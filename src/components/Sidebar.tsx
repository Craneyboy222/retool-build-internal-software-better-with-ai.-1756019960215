import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-200 p-4">
      <ul className="space-y-2">
        <li><Link to="/dashboard" className="block p-2 hover:bg-gray-300">Dashboard</Link></li>
        <li><Link to="/connections" className="block p-2 hover:bg-gray-300">Connections</Link></li>
        <li><Link to="/templates" className="block p-2 hover:bg-gray-300">Templates</Link></li>
      </ul>
    </aside>
  );
};

export default Sidebar;