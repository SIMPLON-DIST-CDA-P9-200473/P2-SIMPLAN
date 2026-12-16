import { Router } from 'express';
import { reservationsRouter } from '../modules/reservations/reservations.routes.js';

export const apiRouter = Router();

// Healthcheck appelé par Railway après chaque déploiement. Sans accès à la base :
// un souci passager de Postgres ne doit pas faire échouer le déploiement d'un code sain.
apiRouter.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

apiRouter.use('/reservations', reservationsRouter);
