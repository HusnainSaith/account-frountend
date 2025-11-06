'use client';

import { useGetBackupStatusQuery } from '@/redux/api/backupApi';
import BackupStats from './BackupStats';
import CreateBackupForm from './CreateBackupForm';
import BackupLogsList from './BackupLogsList';
import { useSelector } from 'react-redux';
import { selectBackupLogs } from '@/redux/selectors/backupSelectors';

export default function BackupDashboard() {
  const { data: status, isLoading, refetch } = useGetBackupStatusQuery();
  const backupLogs = useSelector(selectBackupLogs);

  const handleBackupSuccess = () => {
    refetch();
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Database Backup Management</h1>
        <p className="mt-2 text-gray-600">
          Monitor and manage your database backups. Only owners can create and view backups.
        </p>
      </div>

      <div className="space-y-8">
        <BackupStats status={status} />
        
        <CreateBackupForm onSuccess={handleBackupSuccess} />
        
        <BackupLogsList logs={backupLogs} />
      </div>
    </div>
  );
}