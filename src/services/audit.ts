import { Log } from '../models/Log';

export const logEvent = async (userId: number, action: string) => {
  await Log.create({ userId, action, timestamp: new Date() });
};