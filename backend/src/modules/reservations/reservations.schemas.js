import { z } from 'zod';

const uuidSchema = z.uuid();
const dateTimeSchema = z.iso.datetime({ offset: true }).transform((value) => new Date(value));

export const reservationInputSchema = z
  .object({
    code: z.string().trim().min(1).max(50),
    startDatetime: dateTimeSchema,
    endDatetime: dateTimeSchema,
    partySize: z.number().int().min(1).max(32767),
    userId: uuidSchema,
    courtId: uuidSchema,
    statusId: z.number().int().min(1).max(2147483647),
  })
  .refine((data) => data.endDatetime > data.startDatetime, {
    path: ['endDatetime'],
    message: 'La date de fin doit être après la date de début',
  });

export const reservationIdSchema = z.object({
  id: uuidSchema,
});
