// src/pages/Login.jsx
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { FcGoogle } from 'react-icons/fc';

export default function Login() {
  const [phone, setPhone] = useState('+2348000000000');
  const [manualToken, setManualToken] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleLoginWithToken = (e) => {
    e.preventDefault();
    if (!manualToken.trim()) {
      setError('Please enter your admin token');
      return;
    }
    login(manualToken, phone);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="max-w-md w-full p-8 bg-white dark:bg-gray-800 rounded-xl shadow-md">
        <div className="text-center mb-8">
          <div className="mx-auto h-16 w-16 rounded-full bg-whatsapp-500 flex items-center justify-center mb-4">
            <span className="text-white text-2xl font-bold">W</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h2>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            WhatsApp Payment Verification System
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleLoginWithToken}>
          <div className="mb-4">
            <label className="block text-gray-700 dark:text-gray-300 mb-2">Admin Phone</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded dark:bg-gray-700 dark:text-white"
              placeholder="+2348000000000"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 dark:text-gray-300 mb-2">
              Admin JWT Token
            </label>
            <textarea
              value={manualToken}
              onChange={(e) => setManualToken(e.target.value)}
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded dark:bg-gray-700 dark:text-white"
              placeholder="Paste your JWT token here"
            />
            <p className="text-sm text-gray-500 mt-1">
              Get token from your backend script or secure storage
            </p>
          </div>

          <button
            type="submit"
            className="w-full bg-whatsapp-500 hover:bg-whatsapp-600 text-white font-bold py-2 px-4 rounded transition"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}