'use client';

import { BackupStatusResponse } from '@/types/backup.types';

interface BackupStatsProps {
  status: BackupStatusResponse | null;
}

export default function BackupStats({ status }: BackupStatsProps) {
  const stats = [
    {
      name: 'Total Backups',
      value: status?.totalBackups || 0,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      name: 'Successful',
      value: status?.successfulBackups || 0,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      name: 'Failed',
      value: status?.failedBackups || 0,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {stats.map((stat) => (
        <div key={stat.name} className={`${stat.bgColor} p-6 rounded-lg`}>
          <div className="flex items-center">
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-600">{stat.name}</p>
              <p className={`text-2xl font-semibold ${stat.color}`}>
                {stat.value}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}