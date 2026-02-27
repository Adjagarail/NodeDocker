import { createApp } from './app';
import { env } from './config/env';
import { redisClient } from './config/redis';
import { prisma } from './config/database';

const start = async () => {
  try {
    await redisClient.connect();
    console.log('✓ Redis connecté');

    await prisma.$connect();
    console.log('✓ PostgreSQL connecté');

    const app = createApp();

    app.listen(env.PORT, () => {
      console.log(`✓ Serveur démarré sur le port ${env.PORT} [${env.NODE_ENV}]`);
    });
  } catch (error) {
    console.error('❌ Échec du démarrage :', error);
    process.exit(1);
  }
};

start();
