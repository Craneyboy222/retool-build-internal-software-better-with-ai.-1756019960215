import { databaseConnection } from '../databaseConnection';

beforeAll(async () => {
  await databaseConnection.connect();
});

afterAll(async () => {
  await databaseConnection.disconnect();
});