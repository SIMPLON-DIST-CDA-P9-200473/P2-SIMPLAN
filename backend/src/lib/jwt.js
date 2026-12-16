import jwt from 'jsonwebtoken';
import { env, isProduction } from '../config/env.js';

// Token de connexion, mis dans le cookie
export function setAuthCookie(res, userId) {
  const token = jwt.sign({ id: userId, type: 'access' }, env.JWT_SECRET, { expiresIn: '24h' });

  res.cookie('access_token', token, {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    path: '/api',
    maxAge: 24 * 60 * 60 * 1000, // 24 h en millisecondes
  });
}

// Token de vérification, mis dans le lien de l'e-mail
export function createEmailToken(userId) {
  return jwt.sign({ id: userId, type: 'verify_email' }, env.JWT_SECRET, { expiresIn: '24h' });
}

export function createResetToken(user) {
  return jwt.sign({ id: user.id, type: 'reset_password' }, env.JWT_SECRET + user.password, {
    expiresIn: '1h',
  });
}
