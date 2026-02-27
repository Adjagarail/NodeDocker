import request from 'supertest';
import express, { Express } from 'express';
import { healthCheck } from '../src/controllers/health.controller';

jest.mock('../src/config/env', () => ({
  env: {
    NODE_ENV: 'test',
    PORT: 3000,
    DATABASE_URL: 'postgresql://test',
    REDIS_URL: 'redis://test',
    SESSION_SECRET: 'test-secret-minimum-32-characters-long',
    CORS_ORIGIN: 'http://localhost',
  },
}));

jest.mock('../src/config/database', () => ({
  prisma: {
    $queryRaw: jest.fn().mockResolvedValue([]),
  },
}));

jest.mock('../src/config/redis', () => ({
  redisClient: {
    ping: jest.fn().mockResolvedValue('PONG'),
  },
}));

describe('GET /api/health', () => {
  let app: Express;

  beforeEach(() => {
    app = express();
    app.get('/api/health', healthCheck);
  });

  it('retourne 200 quand tous les services sont disponibles', async () => {
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      status: 'ok',
      services: {
        database: 'ok',
        redis: 'ok',
      },
    });
  });

  it('inclut un timestamp valide', async () => {
    const response = await request(app).get('/api/health');
    expect(response.body.timestamp).toBeDefined();
    expect(new Date(response.body.timestamp).getTime()).not.toBeNaN();
  });

  it('retourne 503 si un service est en erreur', async () => {
    const { prisma } = require('../src/config/database');
    (prisma.$queryRaw as jest.Mock).mockRejectedValueOnce(new Error('DB error'));

    const response = await request(app).get('/api/health');
    expect(response.status).toBe(503);
    expect(response.body.services.database).toBe('error');
  });
});
