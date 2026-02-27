import { Request, Response } from 'express';
import { prisma } from '../config/database';
import { redisClient } from '../config/redis';

export const healthCheck = async (req: Request, res: Response) => {
  const health = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    services: {
      database: 'unknown',
      redis: 'unknown',
    },
  };

  try {
    await prisma.$queryRaw`SELECT 1`;
    health.services.database = 'ok';
  } catch {
    health.services.database = 'error';
  }

  try {
    await redisClient.ping();
    health.services.redis = 'ok';
  } catch {
    health.services.redis = 'error';
  }

  const allOk = Object.values(health.services).every((s) => s === 'ok');
  return res.status(allOk ? 200 : 503).json(health);
};
