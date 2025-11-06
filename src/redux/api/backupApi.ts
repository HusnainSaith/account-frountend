import { baseApi } from './baseApi';
import { BackupStatusResponse, CreateBackupResponse } from '@/types/backup.types';

export const backupApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBackupStatus: builder.query<BackupStatusResponse, void>({
      query: () => '/api/backup/status',
      providesTags: ['Backup'],
    }),
    createBackup: builder.mutation<CreateBackupResponse, void>({
      query: () => ({
        url: '/api/backup/create',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      }),
      invalidatesTags: ['Backup'],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetBackupStatusQuery,
  useCreateBackupMutation,
} = backupApi;