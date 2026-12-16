import jwt from 'jsonwebtoken';
import { env, isProduction } from '../config/env.js';

export function setAuthCookie(res, userId) {
  const token = jwt.sign({ id: userId }, env.JWT_SECRET, { expiresIn: '24h' });

  res.cookie('access_token', token, {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    path: '/api',
    maxAge: 24 * 60 * 60 * 1000, // 24 h en millisecondes
  });
}
