import { z } from 'zod';

export const courtIdSchema = z.object({
  id: z.string().uuid(),
});

export const courtInputSchema = z.object({
  name: z.string().trim().min(1).max(50),
  capacity: z.number().int().positive().max(32767),
  type: z.string().trim().min(1).max(25),
  statusCourt: z.enum(['open', 'closed', 'exceptional_closure']).default('open'),
  address: z.string().trim().min(1).max(100),
  imageUrl: z.httpUrl().nullable().optional(),
});
