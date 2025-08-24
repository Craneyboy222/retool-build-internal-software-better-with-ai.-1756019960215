import { Pool } from 'pg';
import { logError } from './logging';

const pool = new Pool({
  max: 20,
  connectionString: process.env.DATABASE_URL,
  idleTimeoutMillis: 30000
});

pool.on('error', (err) => {
  logError('Unexpected error on idle client', err);
  process.exit(-1);
});

export const query = (text: string, params?: any[]) => {
  return pool.query(text, params);
};

export const getClient = async () => {
  const client = await pool.connect();
  const release = client.release;
  const timeout = setTimeout(() => {
    logError('A client has been checked out for too long');
  }, 30000);

  client.release = () => {
    clearTimeout(timeout);
    client.release = release;
    return release.apply(client);
  };
  return client;
};