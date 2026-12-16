import { Router } from 'express';
import {
  createCourtHandler,
  deleteCourtHandler,
  getCourtHandler,
  listCourtsHandler,
  updateCourtHandler,
} from './courts.controller.js';

export const courtsRouter = Router();

courtsRouter.get('/', listCourtsHandler);
courtsRouter.post('/', createCourtHandler);
courtsRouter.get('/:id', getCourtHandler);
courtsRouter.put('/:id', updateCourtHandler);
courtsRouter.delete('/:id', deleteCourtHandler);
