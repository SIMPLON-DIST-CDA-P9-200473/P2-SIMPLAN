import { reservationIdSchema, reservationInputSchema } from './reservations.schemas.js';
import {
  createReservation,
  deleteReservation,
  getReservation,
  listReservations,
  updateReservation,
} from './reservations.service.js';

export async function listReservationsHandler(req, res) {
  res.json(await listReservations());
}

export async function getReservationHandler(req, res) {
  const { id } = reservationIdSchema.parse(req.params);
  res.json(await getReservation(id));
}

export async function createReservationHandler(req, res) {
  const data = reservationInputSchema.parse(req.body);
  res.status(201).json(await createReservation(data));
}

export async function updateReservationHandler(req, res) {
  const { id } = reservationIdSchema.parse(req.params);
  const data = reservationInputSchema.parse(req.body);
  res.json(await updateReservation(id, data));
}

export async function deleteReservationHandler(req, res) {
  const { id } = reservationIdSchema.parse(req.params);
  await deleteReservation(id);
  res.status(204).end();
}
