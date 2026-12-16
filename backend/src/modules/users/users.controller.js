import {
  createUserSchema,
  loginSchema,
  verifyEmailTokenSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from './users.schemas.js';
import {
  createUser,
  loginUser,
  verifyEmail,
  forgotPassword,
  resetPassword,
} from './users.service.js';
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

export async function forgotPasswordHandler(req, res) {
  const { email } = forgotPasswordSchema.parse(req.body);

  await forgotPassword(email);

  res.status(200).json({ message: 'Si un compte existe avec cet e-mail, un lien a été envoyé' });
}

export async function resetPasswordHandler(req, res) {
  const data = resetPasswordSchema.parse(req.body);
  await resetPassword(data);
  res.sendStatus(204);
}
