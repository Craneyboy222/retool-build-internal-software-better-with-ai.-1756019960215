import { exec } from 'child_process';

export const backupDatabase = async (backupFile: string) => {
  const command = `pg_dump -U ${process.env.DB_USER} -h ${process.env.DB_HOST} -d ${process.env.DB_NAME} -F c -b -v -f ${backupFile}`;
  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error(`Error backing up database: ${stderr}`);
      throw error;
    }
    console.log(`Database backup completed: ${stdout}`);
  });
};