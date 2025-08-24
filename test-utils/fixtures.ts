import { databaseConnection } from '../databaseConnection';

export const resetDatabase = async () => {
  const client = await databaseConnection.getClient();
  await client.query('TRUNCATE TABLE Users, Projects, Tools, Connections, Templates, Logs RESTART IDENTITY CASCADE');
};