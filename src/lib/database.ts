import { Pool } from 'pg';
import { databaseConfig } from '../config';

export const getDatabaseConnection = (): Pool => {
  return new Pool(databaseConfig);
};