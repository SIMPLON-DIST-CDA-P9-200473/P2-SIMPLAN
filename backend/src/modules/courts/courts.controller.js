import { courtInputSchema, courtIdSchema } from './courts.schemas.js';
import { createCourt, deleteCourt, getCourt, listCourts, updateCourt } from './courts.service.js';

export async function listCourtsHandler(req, res) {
  res.json(await listCourts());
}

export async function getCourtHandler(req, res) {
  const { id } = courtIdSchema.parse(req.params);
  res.json(await getCourt(id));
}

export async function createCourtHandler(req, res) {
  const data = courtInputSchema.parse(req.body);
  res.status(201).json(await createCourt(data));
}

export async function updateCourtHandler(req, res) {
  const { id } = courtIdSchema.parse(req.params);
  const data = courtInputSchema.parse(req.body);
  res.json(await updateCourt(id, data));
}

export async function deleteCourtHandler(req, res) {
  const { id } = courtIdSchema.parse(req.params);
  await deleteCourt(id);
  res.status(204).end();
}
