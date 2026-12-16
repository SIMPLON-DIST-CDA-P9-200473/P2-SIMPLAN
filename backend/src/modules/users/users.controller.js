import { createUserSchema, loginSchema } from './users.schemas.js';
import { createUser, loginUser } from './users.service.js';
import { setAuthCookie } from '../../lib/jwt.js';

export async function createUserHandler(req, res) {
  const data = createUserSchema.parse(req.body);
  const user = await createUser(data);

  setAuthCookie(res, user.id);
  res.status(201).json(user);
}

export async function loginHandler(req, res) {
  const data = loginSchema.parse(req.body);
  const user = await loginUser(data);

  setAuthCookie(res, user.id);
  res.json(user);
}

export function logoutHandler(req, res) {
  res.clearCookie('access_token', { path: '/api' });
  res.status(204).end();
}

export function meHandler(req, res) {
  res.json(req.user);
}
