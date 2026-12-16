import { prisma } from '../../lib/prisma.js';
import { httpError } from '../../middlewares/errorHandler.js';
import { hashPassword, verifyPassword } from '../../lib/password.js';

export async function createUser(data) {
  const passwordHash = await hashPassword(data.password);

  return prisma.users.create({
    data: {
      ...data,
      password: passwordHash,
      roleId: 1,
    },
    omit: { password: true },
  });
}
