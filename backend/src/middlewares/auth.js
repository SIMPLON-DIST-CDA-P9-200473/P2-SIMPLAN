import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { prisma } from '../lib/prisma.js';
import { httpError } from './errorHandler.js';

export async function requireAuth(req, res, next) {
  const token = req.cookies.access_token;
  if (!token) throw httpError(401, 'UNAUTHORIZED', 'Vous devez être connecté');

  let payload;
  try {
    payload = jwt.verify(token, env.JWT_SECRET);
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      throw httpError(401, 'TOKEN_EXPIRED', 'Session expirée, reconnectez-vous');
    }
    throw httpError(401, 'UNAUTHORIZED', 'Vous devez être connecté');
  }

  if (payload.type !== 'access') {
    throw httpError(401, 'UNAUTHORIZED', 'Vous devez être connecté');
  }

  const user = await prisma.users.findUnique({
    where: { id: payload.id },
    omit: { password: true },
  });
  if (!user) throw httpError(401, 'UNAUTHORIZED', 'Vous devez être connecté');

  req.user = user;
  next();
}

export function requireVerified(req, res, next) {
  if (!req.user.verificationDate) {
    throw httpError(403, 'EMAIL_NOT_VERIFIED', 'Vérifiez votre e-mail pour continuer');
  }
  next();
}
