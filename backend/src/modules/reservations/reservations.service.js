import { prisma } from '../../lib/prisma.js';
import { httpError } from '../../middlewares/errorHandler.js';

export function listReservations() {
  return prisma.reservation.findMany({
    orderBy: { startDatetime: 'asc' },
  });
}

export async function getReservation(id) {
  const reservation = await prisma.reservation.findUnique({
    where: { id },
  });

  if (!reservation) {
    throw httpError(404, 'RESERVATION_NOT_FOUND', 'Réservation introuvable');
  }

  return reservation;
}

function handleReservationWriteError(error) {
  if (error?.code === 'P2002') {
    throw httpError(409, 'RESERVATION_CODE_CONFLICT', 'Ce code de réservation existe déjà');
  }

  if (error?.code === 'P2003') {
    throw httpError(
      400,
      'INVALID_RESERVATION_REFERENCE',
      'Utilisateur, terrain ou statut introuvable',
    );
  }

  throw error;
}

export async function createReservation(data) {
  try {
    return await prisma.reservation.create({ data });
  } catch (error) {
    handleReservationWriteError(error);
  }
}

export async function updateReservation(id, data) {
  await getReservation(id);

  try {
    return await prisma.reservation.update({
      where: { id },
      data,
    });
  } catch (error) {
    handleReservationWriteError(error);
  }
}

export async function deleteReservation(id) {
  await getReservation(id);
  await prisma.reservation.delete({ where: { id } });
}
