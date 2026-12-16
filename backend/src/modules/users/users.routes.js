import { Router } from 'express';
import { createUserHandler, loginHandler, logoutHandler } from './users.controller.js';

export const usersRouter = Router();

usersRouter.post('/register', createUserHandler);
usersRouter.post('/login', loginHandler);
usersRouter.post('/logout', logoutHandler);
