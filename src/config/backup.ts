/* Backup configuration */

export const BACKUP_CONFIG = {
  frequency: 'daily', // Backup frequency: daily, weekly, monthly
  retentionPeriod: 30, // Number of days to retain backups
  storageLocation: 's3://enterprise-backups', // Backup storage location
  encryption: true, // Enable encryption for backups
  notificationEmail: 'admin@enterprise.com' // Notification email for backup status
};