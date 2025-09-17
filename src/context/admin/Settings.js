import React, { useState, useEffect } from 'react';
import { useAuth } from '../AuthContext';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import '../../context/admin/styles.css';

const Settings = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [isMinimized, setIsMinimized] = useState(false);
  const [sidebarTextColor, setSidebarTextColor] = useState(() => localStorage.getItem('sidebarTextColor') || 'teal-500');

  useEffect(() => {
    localStorage.setItem('sidebarTextColor', sidebarTextColor);
  }, [sidebarTextColor]);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar
        isMinimized={isMinimized}
        setIsMinimized={setIsMinimized}
        sidebarTextColor={sidebarTextColor}
      />
      <div
        className={`flex-grow p-6 transition-all duration-300 w-full 
          ${isMinimized ? 'content-shift-collapsed' : 'content-shift-expanded'}`}
      >
        <h1 className="text-2xl font-bold mb-4 text-gray-700">Settings</h1>
        <div className="mb-4">
          <label htmlFor="sidebar-color" className="mr-2">Sidebar Text Color:</label>
          <select
            id="sidebar-color"
            value={sidebarTextColor}
            onChange={(e) => setSidebarTextColor(e.target.value)}
            className="p-2 rounded-md border border-gray-300"
          >
            <option value="teal-500">Teal</option>
            <option value="blue-600">Blue</option>
            <option value="white">White</option>
            <option value="gray-700">Gray</option>
          </select>
        </div>
        <button
          onClick={() => {
            logout();
            navigate('/admin');
          }}
          className="bg-teal-500 text-white p-3 rounded-md hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500 transition duration-200 mb-6"
        >
          Logout
        </button>
        <p className="text-gray-700">Configure application settings here.</p>
      </div>
    </div>
  );
};

export default Settings;