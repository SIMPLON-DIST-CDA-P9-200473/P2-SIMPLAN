import { Router } from 'express';
import {
  createReservationHandler,
  deleteReservationHandler,
  getReservationHandler,
  listReservationsHandler,
  updateReservationHandler,
} from './reservations.controller.js';

export const reservationsRouter = Router();

reservationsRouter.get('/', listReservationsHandler);
reservationsRouter.post('/', createReservationHandler);
reservationsRouter.get('/:id', getReservationHandler);
reservationsRouter.put('/:id', updateReservationHandler);
reservationsRouter.delete('/:id', deleteReservationHandler);
