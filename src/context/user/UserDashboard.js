import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import FileUploader from '../../components/FileUploader';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import '../../components/styles.css';

const UserDashboard = () => {
  const [user, setUser] = useState(null);
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const apiUrl = process.env.REACT_APP_API_URL.endsWith('/')
          ? process.env.REACT_APP_API_URL.slice(0, -1)
          : process.env.REACT_APP_API_URL;
        const res = await axios.get(`${apiUrl}/profile`, {
          headers: { 
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
        });
        setUser(res.data);
      } catch (err) {
        toast.error('Failed to fetch user data');
        logout();
        navigate('/login');
      }
    };
    fetchUser();
  }, [token, navigate, logout]);

  const handleUpload = (url) => {
    toast.success(`File uploaded: ${url}`);
  };

  return (
    <div className="min-h-screen p-8 bg-gray-100">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">User Dashboard</h2>
      {user ? (
        <div className="space-y-4">
          <p className="text-gray-700">Welcome, {user.username}!</p>
          <p className="text-gray-700">Email: {user.email}</p>
          <p className="text-gray-700">Role: {user.role}</p>
          <button
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="bg-red-500 text-white p-3 rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 transition duration-200"
          >
            Logout
          </button>
          <FileUploader onUpload={handleUpload} />
        </div>
      ) : (
        <p className="text-gray-700">Loading...</p>
      )}
    </div>
  );
};

export default UserDashboard;