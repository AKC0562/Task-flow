import {z} from 'zod'

export const registerSchema = z.object({
    name: z
    .string()
    .trim()
    .min(2,"Name must be longer than 2 chars"),
    email: z
    .string()
    .trim()
    .email("Invalid email address")
    .toLowerCase(),
    password: z
    .string()
    .min(8,"Password should be longer than 8 chars")
})