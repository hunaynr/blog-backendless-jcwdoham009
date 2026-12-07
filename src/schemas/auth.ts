import z from "zod";

export const registerSchema = z.object({
    name: z.string().min(3, { error: "Name must be at least 3 character" }),
    email: z.email(),
    password: z
        .string()
        .min(6, { error: "Password must be at least 6 characters" })
        .regex(/[A-Z]/, {
            error: "Password must contain at least one uppercase character",
        })
        .regex(/[a-z]/, {
            error: "Password must contain at least one lowercase character",
        })
        .regex(/[0-9]/, {
            error: "Password must contain at least one number",
        })
        .regex(/[^a-zA-Z0-9]/, {
            error: "Password must contain at least one special character",
        }),
});

export const loginSchema = z.object({
    email: z.email(),
    password: z
        .string()
        .min(1, { error: "Password must be at least 1 characters" }),
});

export type RegisterSchema = z.infer<typeof registerSchema>;
export type LoginSchema = z.infer<typeof loginSchema>;
