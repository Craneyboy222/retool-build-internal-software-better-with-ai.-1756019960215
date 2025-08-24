import Redis from 'redis';

const redisClient = Redis.createClient({
  host: process.env.REDIS_HOST || 'localhost',
  port: Number(process.env.REDIS_PORT) || 6379
});

redisClient.on('error', (err) => {
  console.error('Redis error:', err);
});

export const cache = {
  get: (key: string) => new Promise((resolve, reject) => {
    redisClient.get(key, (err, data) => {
      if (err) return reject(err);
      resolve(data ? JSON.parse(data) : null);
    });
  }),
  set: (key: string, value: any, expiration: number = 3600) => {
    redisClient.set(key, JSON.stringify(value), 'EX', expiration);
  }
};