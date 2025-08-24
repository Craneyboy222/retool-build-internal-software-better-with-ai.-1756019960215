import React from 'react';
import { NavLink } from 'react-router-dom';

interface MenuProps {
  items: { label: string; href: string }[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  return (
    <nav className="bg-gray-800">
      <div className="px-2 py-3">
        <div className="space-x-4">
          {items.map((item, index) => (
            <NavLink
              key={index}
              to={item.href}
              className="text-white hover:bg-gray-700 px-3 py-2 rounded-md text-sm font-medium"
              activeClassName="bg-gray-900"
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Menu;
