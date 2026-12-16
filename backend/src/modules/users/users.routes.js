import { Router } from 'express';
import { createUserHandler } from './users.controller.js';

export const usersRouter = Router();

usersRouter.post('/register', createUserHandler);
