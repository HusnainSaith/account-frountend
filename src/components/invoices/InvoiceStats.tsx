'use client';

import { useGetStatsQuery } from '../../redux/api/invoiceApi';

export default function InvoiceStats() {
  const { data: stats, isLoading } = useGetStatsQuery();

  if (isLoading) return <div>Loading stats...</div>;

  const statItems = [
    { label: 'Draft', value: stats?.draft || 0, color: 'bg-gray-100 text-gray-800' },
    { label: 'Sent', value: stats?.sent || 0, color: 'bg-blue-100 text-blue-800' },
    { label: 'Paid', value: stats?.paid || 0, color: 'bg-green-100 text-green-800' },
    { label: 'Overdue', value: stats?.overdue || 0, color: 'bg-red-100 text-red-800' },
    { label: 'Cancelled', value: stats?.cancelled || 0, color: 'bg-yellow-100 text-yellow-800' },
  ];

  return (
    <div className="grid grid-cols-5 gap-4 mb-6">
      {statItems.map((item) => (
        <div key={item.label} className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">{item.label}</p>
              <p className="text-2xl font-bold text-gray-900">{item.value}</p>
            </div>
            <div className={`px-2 py-1 rounded-full text-xs font-medium ${item.color}`}>
              {item.label}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}