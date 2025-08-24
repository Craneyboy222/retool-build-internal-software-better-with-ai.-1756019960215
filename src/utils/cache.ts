import NodeCache from 'node-cache';
import { Logger } from './logger';

const cache = new NodeCache();
const logger = new Logger('CacheUtil');

export const setCache = (key: string, value: any, ttl: number = 3600) => {
  try {
    cache.set(key, value, ttl);
    logger.info(`Cache set for key: ${key}`);
  } catch (error) {
    logger.error(`Failed to set cache for key: ${key}`, error);
  }
};

export const getCache = (key: string): any => {
  try {
    const value = cache.get(key);
    logger.info(`Cache retrieved for key: ${key}`);
    return value;
  } catch (error) {
    logger.error(`Failed to retrieve cache for key: ${key}`, error);
    return null;
  }
};

export const delCache = (key: string) => {
  try {
    cache.del(key);
    logger.info(`Cache deleted for key: ${key}`);
  } catch (error) {
    logger.error(`Failed to delete cache for key: ${key}`, error);
  }
};
