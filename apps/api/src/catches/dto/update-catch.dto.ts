import { z } from 'zod';
import { createCatchSchema } from './create-catch.dto.js';

export const updateCatchSchema = createCatchSchema.partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field is required',
  });

export type UpdateCatchDto = z.infer<typeof updateCatchSchema>;