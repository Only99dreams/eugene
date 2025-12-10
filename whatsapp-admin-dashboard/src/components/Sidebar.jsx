// src/components/Sidebar.jsx
import { NavLink } from 'react-router-dom';
import { FiHome, FiMessageSquare, FiLogOut } from 'react-icons/fi';

export default function Sidebar({ onLogout }) {
  return (
    <div className="w-64 bg-white dark:bg-gray-800 shadow-md">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">Admin Panel</h2>
      </div>
      <nav className="mt-4">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex items-center px-6 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 ${
              isActive ? 'bg-whatsapp-100 dark:bg-gray-700 font-medium' : ''
            }`
          }
        >
          <FiHome className="mr-3" />
          Dashboard
        </NavLink>
        <NavLink
          to="/tickets"
          className={({ isActive }) =>
            `flex items-center px-6 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 ${
              isActive ? 'bg-whatsapp-100 dark:bg-gray-700 font-medium' : ''
            }`
          }
        >
          <FiMessageSquare className="mr-3" />
          Support Tickets
        </NavLink>
      </nav>
      <div className="absolute bottom-0 w-64 p-4 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={onLogout}
          className="flex items-center text-red-600 hover:text-red-800 dark:text-red-400 w-full"
        >
          <FiLogOut className="mr-3" />
          Logout
        </button>
      </div>
    </div>
  );
}