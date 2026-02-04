import { z } from 'zod';

export const UserProfileSchema = z.object({
    id: z.string().uuid(),
    email: z.string().email(),
    role: z.enum(['student', 'admin']),
    university: z.string().optional(),
    semester: z.number().int().optional(),
});
