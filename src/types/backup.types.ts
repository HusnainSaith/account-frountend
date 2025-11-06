export enum BackupType {
  AUTOMATIC = 'automatic',
  MANUAL = 'manual'
}

export enum BackupStatus {
  SUCCESS = 'success',
  FAILED = 'failed'
}

export interface BackupLog {
  id: string;
  companyId: string;
  backupType: BackupType;
  backupLocation: string;
  backupSize: number | null;
  status: BackupStatus;
  createdAt: string;
  updatedAt: string;
}

export interface BackupStatusResponse {
  lastBackup: BackupLog | null;
  totalBackups: number;
  successfulBackups: number;
  failedBackups: number;
}

export interface CreateBackupResponse {
  success: boolean;
  filename: string;
  uploadedAt: string;
  message: string;
}