import { createUserSchema, loginSchema, verifyEmailTokenSchema } from './users.schemas.js';
import { createUser, loginUser, verifyEmail } from './users.service.js';
import { setAuthCookie, createEmailToken } from '../../lib/jwt.js';
import { sendVerificationEmail } from '../../lib/mailer.js';

export async function createUserHandler(req, res) {
  const data = createUserSchema.parse(req.body);
  const user = await createUser(data);

  setAuthCookie(res, user.id);
  try {
    await sendVerificationEmail(user.email, createEmailToken(user.id));
  } catch (error) {
    console.error('envoi email impossible', error);
  }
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

export async function verifyEmailHandler(req, res) {
  const { token } = verifyEmailTokenSchema.parse(req.body);
  await verifyEmail(token);
  res.status(204).end();
}
