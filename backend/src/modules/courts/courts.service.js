import { prisma } from '../../lib/prisma.js';
import { httpError } from '../../middlewares/errorHandler.js';

export function listCourts() {
  return prisma.court.findMany({ orderBy: { name: 'desc' } });
}

export async function getCourt(id) {
  const court = await prisma.court.findUnique({ where: { id } });
  if (!court) throw httpError(404, 'COURT_NOT_FOUND', 'Court introuvable');
  return court;
}

export function createCourt(data) {
  return prisma.court.create({ data });
}

export async function updateCourt(id, data) {
  await getCourt(id);
  return prisma.court.update({ where: { id }, data });
}

export async function deleteCourt(id) {
  await getCourt(id);
  await prisma.court.delete({ where: { id } });
}
