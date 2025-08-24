import Redis from 'ioredis';

const redis = new Redis();

// Cache business logic
export const cacheData = async (key: string, value: any, ttl: number) => {
  try {
    await redis.set(key, JSON.stringify(value), 'EX', ttl);
  } catch (error) {
    console.error('CacheService: Error caching data', error);
  }
};

export const getCachedData = async (key: string) => {
  try {
    const data = await redis.get(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('CacheService: Error fetching cached data', error);
    return null;
  }
};