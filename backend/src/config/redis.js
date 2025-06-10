import { Redis } from 'ioredis';
import dotenv from 'dotenv';

dotenv.config();

let redisClient;

try {
  redisClient = new Redis(process.env.REDIS_URL, {
    maxRetriesPerRequest: 3,
    enableReadyCheck: true,
    lazyConnect: true, // Connect only when a command is issued
    showFriendlyErrorStack: process.env.NODE_ENV === 'development',
    tls: process.env.REDIS_TLS === 'true' ? {} : undefined,
    reconnectOnError: (err) => {
      const targetError = 'READONLY';
      if (err.message.includes(targetError)) {
        // Only reconnect when the error contains "READONLY"
        return true; 
      }
      return false;
    },
  });

  redisClient.on('connect', () => {
    console.log('🔗 Connected to Redis');
  });

  redisClient.on('ready', () => {
    console.log('✅ Redis client is ready');
  });

  redisClient.on('error', (err) => {
    console.error('❌ Redis connection error:', err);
  });

  redisClient.on('reconnecting', () => {
    console.log('🔄 Reconnecting to Redis...');
  });

  redisClient.on('end', () => {
    console.log('🔚 Redis connection ended');
  });

} catch (error) {
  console.error('❌ Failed to create Redis client:', error);
  // Prevent app from crashing if Redis is not available on startup
  // The service will attempt to connect lazily on first command
  redisClient = {
    get: async () => null,
    set: async () => {},
    del: async () => {},
    on: () => {},
    connect: async () => {
      console.error('Redis not available, emulating connect.');
      throw new Error('Redis not available');
    },
    disconnect: async () => {}
  };
}

export default redisClient; 