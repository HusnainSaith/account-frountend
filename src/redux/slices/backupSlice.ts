import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { BackupLog, BackupStatusResponse } from '@/types/backup.types';

interface BackupState {
  backupLogs: BackupLog[];
  backupStatus: BackupStatusResponse | null;
  isCreatingBackup: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: BackupState = {
  backupLogs: [],
  backupStatus: null,
  isCreatingBackup: false,
  loading: false,
  error: null,
};

const backupSlice = createSlice({
  name: 'backup',
  initialState,
  reducers: {
    setBackupLogs: (state, action: PayloadAction<BackupLog[]>) => {
      state.backupLogs = action.payload;
    },
    setBackupStatus: (state, action: PayloadAction<BackupStatusResponse>) => {
      state.backupStatus = action.payload;
    },
    addBackupLog: (state, action: PayloadAction<BackupLog>) => {
      state.backupLogs.unshift(action.payload);
    },
    setIsCreatingBackup: (state, action: PayloadAction<boolean>) => {
      state.isCreatingBackup = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { 
  setBackupLogs, 
  setBackupStatus, 
  addBackupLog, 
  setIsCreatingBackup, 
  setLoading, 
  setError, 
  clearError 
} = backupSlice.actions;
export default backupSlice.reducer;