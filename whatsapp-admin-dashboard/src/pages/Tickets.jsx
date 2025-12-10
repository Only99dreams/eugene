// src/pages/Tickets.jsx
import { useState, useEffect } from 'react';
import api from '../api/api';
import { format } from '../utils/formatDate';

export default function Tickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const res = await api.get('/api/admin/tickets');
        setTickets(res.data);
      } catch (err) {
        console.error('Failed to load tickets');
      } finally {
        setLoading(false);
      }
    };
    fetchTickets();
  }, []);

  const resolveTicket = async (id) => {
    try {
      await api.post(`/api/admin/tickets/${id}/resolve`);
      setTickets(tickets.map(t => t._id === id ? { ...t, status: 'resolved' } : t));
    } catch (err) {
      alert('Failed to resolve ticket');
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Support Tickets</h2>
        <p className="text-gray-600 dark:text-gray-400">
          {tickets.filter(t => t.status === 'open').length} open tickets
        </p>
      </div>

      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : (
        <div className="space-y-4">
          {tickets.map((ticket) => (
            <div key={ticket._id} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
              <div className="flex justify-between">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {ticket.userPhoneNumber}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 mt-1">{ticket.issue}</p>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    ticket.status === 'open' 
                      ? 'bg-yellow-100 text-yellow-800' 
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {ticket.status}
                  </span>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {format(new Date(ticket.createdAt))}
                  </p>
                </div>
              </div>
              {ticket.status === 'open' && (
                <button
                  onClick={() => resolveTicket(ticket._id)}
                  className="mt-3 text-sm bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded"
                >
                  Mark as Resolved
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}