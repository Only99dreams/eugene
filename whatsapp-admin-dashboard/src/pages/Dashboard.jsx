// src/pages/Dashboard.jsx
import { useState, useEffect } from 'react';
import api from '../api/api';
import VerificationRow from '../components/VerificationRow';
import { format } from '../utils/formatDate';

export default function Dashboard() {
  const [verifications, setVerifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVerifications = async () => {
      try {
        const res = await api.get('/api/admin/verifications');
        setVerifications(res.data);
      } catch (err) {
        console.error('Failed to load verifications');
      } finally {
        setLoading(false);
      }
    };
    fetchVerifications();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'verified': return 'bg-green-100 text-green-800';
      case 'fraud': return 'bg-red-100 text-red-800';
      case 'failed': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Recent Verifications</h2>
        <p className="text-gray-600 dark:text-gray-400">
          {verifications.length} receipts processed
        </p>
      </div>

      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : (
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Ref</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {verifications.map((v) => (
                <VerificationRow key={v._id} verification={v} getStatusColor={getStatusColor} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}