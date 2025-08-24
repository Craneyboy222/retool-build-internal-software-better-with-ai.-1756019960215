import { exec } from 'child_process';
import { databaseConfig } from '../config';

class BackupService {
  public async backupDatabase(): Promise<void> {
    const { user, host, database } = databaseConfig;
    const backupCommand = `pg_dump -U ${user} -h ${host} ${database} > backup.sql`;

    exec(backupCommand, (error, stdout, stderr) => {
      if (error) {
        console.error('Backup failed:', error);
        throw new Error('Backup failed');
      }
      console.log('Backup completed successfully.');
    });
  }
}

export const backupService = new BackupService();