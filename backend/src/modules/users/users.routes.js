import { Router } from 'express';
import { createUserHandler, loginHandler, logoutHandler, meHandler } from './users.controller.js';
import { requireAuth } from '../../middlewares/auth.js';

export const usersRouter = Router();

usersRouter.post('/register', createUserHandler);
usersRouter.post('/login', loginHandler);
usersRouter.post('/logout', logoutHandler);
usersRouter.get('/me', requireAuth, meHandler);
