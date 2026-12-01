import { z } from 'zod';

export const createCatchSchema = z.object({
  species: z.string().trim().min(1).max(100),

  lengthCm: z.number().positive().max(9999.99)
    .multipleOf(0.01),

  weightKg: z.number().positive().max(9999.999)
    .multipleOf(0.001),

  caughtAt: z.string().datetime({ offset: true }),
}).strict();

export type CreateCatchDto = z.infer<
  typeof createCatchSchema
>;