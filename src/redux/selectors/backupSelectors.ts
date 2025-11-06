import { createSelector } from "@reduxjs/toolkit";
import { RootState } from "../store";
import { BackupType, BackupStatus } from "../../types/backup.types";

const selectBackupState = (state: RootState) => state.backup;

export const selectBackupStatus = createSelector(
  [selectBackupState],
  (backup) => backup.backupStatus
);

export const selectBackupLogs = createSelector(
  [selectBackupState],
  (backup) => backup.backupLogs
);

export const selectIsCreatingBackup = createSelector(
  [selectBackupState],
  (backup) => backup.isCreatingBackup
);

export const selectBackupLoading = createSelector(
  [selectBackupState],
  (backup) => backup.loading
);

export const selectBackupError = createSelector(
  [selectBackupState],
  (backup) => backup.error
);

export const selectLastBackup = createSelector(
  [selectBackupStatus],
  (status) => status?.lastBackup
);

export const selectAutomaticBackupEnabled = createSelector(
  [selectBackupStatus],
  (status) => status?.automaticBackupEnabled || false
);

export const selectBackupsByType = createSelector(
  [selectBackupLogs, (state: RootState, type: BackupType) => type],
  (logs, type) => logs.filter((log) => log.backupType === type)
);

export const selectSuccessfulBackups = createSelector(
  [selectBackupLogs],
  (logs) => logs.filter((log) => log.status === BackupStatus.SUCCESS)
);

export const selectFailedBackups = createSelector([selectBackupLogs], (logs) =>
  logs.filter((log) => log.status === BackupStatus.FAILED)
);
