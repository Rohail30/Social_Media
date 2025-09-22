import { z } from "zod";

export const registerSchema = {
  body: z.object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    email: z.string().email().toLowerCase(),
    password: z.string().min(6),
  }),
};

export const loginSchema = z.object({
  email: z.string().email().toLowerCase(),
  password: z.string().min(1),
});
