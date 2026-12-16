import { prisma } from '../../lib/prisma.js';
import { httpError } from '../../middlewares/errorHandler.js';
import { hashPassword, verifyPassword } from '../../lib/password.js';
import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';
import { createResetToken } from '../../lib/jwt.js';
import { sendResetPasswordEmail } from '../../lib/mailer.js';

const TAKEN_CONFLICT_MESSAGES = {
  username: 'Ce pseudo est déjà pris',
  email: 'Cet e-mail est déjà utilisé',
  phone: 'Ce téléphone est déjà utilisé',
};

export async function createUser(data) {
  const passwordHash = await hashPassword(data.password);

  try {
    return await prisma.users.create({
      data: {
        ...data,
        password: passwordHash,
        roleId: 1,
      },
      omit: { password: true },
    });
  } catch (error) {
    if (error.code === 'P2002') {
      const field = error.meta.target[0];
      throw httpError(409, `${field.toUpperCase()}_TAKEN`, TAKEN_CONFLICT_MESSAGES[field]);
    }
    throw error;
  }
}

export async function loginUser({ email, password }) {
  const user = await prisma.users.findUnique({ where: { email } });
  if (!user) {
    throw httpError(401, 'INVALID_CREDENTIALS', 'E-mail ou mot de passe incorrect');
  }

  const isValid = await verifyPassword(user.password, password);
  if (!isValid) {
    throw httpError(401, 'INVALID_CREDENTIALS', 'E-mail ou mot de passe incorrect');
  }

  const { password: _hash, ...safeUser } = user;
  return safeUser;
}

export async function verifyEmail(token) {
  let payload;
  try {
    payload = jwt.verify(token, env.JWT_SECRET);
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      throw httpError(400, 'TOKEN_EXPIRED', 'Ce lien a expiré');
    }
    throw httpError(400, 'TOKEN_INVALID', 'Ce lien est invalide');
  }

  if (payload.type !== 'verify_email') {
    throw httpError(400, 'TOKEN_INVALID', 'Ce lien est invalide');
  }

  await prisma.users.updateMany({
    where: { id: payload.id, verificationDate: null },
    data: { verificationDate: new Date() },
  });
}

export async function forgotPassword(email) {
  const user = await prisma.users.findUnique({ where: { email } });
  if (!user) return;

  const token = createResetToken(user);

  try {
    await sendResetPasswordEmail(user.email, token);
  } catch (error) {
    console.error('envoi email impossible', error);
  }
}

export async function resetPassword({ token, password }) {
  const decoded = jwt.decode(token);
  if (decoded?.type !== 'reset_password') {
    throw httpError(400, 'TOKEN_INVALID', 'Ce lien est invalide');
  }

  const user = await prisma.users.findUnique({ where: { id: decoded.id } });
  if (!user) {
    throw httpError(400, 'TOKEN_INVALID', 'Ce lien est invalide');
  }

  try {
    jwt.verify(token, env.JWT_SECRET + user.password);
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      throw httpError(400, 'TOKEN_EXPIRED', 'Ce lien a expiré');
    }
    throw httpError(400, 'TOKEN_INVALID', 'Ce lien est invalide');
  }

  const passwordHash = await hashPassword(password);
  await prisma.users.update({
    where: { id: user.id },
    data: { password: passwordHash },
  });
}
