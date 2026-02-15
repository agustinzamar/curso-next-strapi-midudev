import { StrapiError } from "@/types/strapi";
import { z } from "zod";

export const SignInFormSchema = z.object({
    identifier: z.string()
        .min(3, "Username or email must be at least 3 characters long"),
    password: z.string()
        .min(6, "Password must be at least 6 characters long")
        .max(100, "Password must be at most 100 characters long"),  
})

export const SignUpFormSchema = z.object({
    username: z.string()
        .min(3, "Username must be at least 3 characters long")
        .max(20, "Username must be less than 20 characters long"),
    email: z.email('Please enter a valid email'),
    password: z.string()
        .min(6, "Password must be at least 6 characters long")
        .max(100, "Password must be at most 100 characters long"),
})

export type SignInFormValues = z.infer<typeof SignInFormSchema>
export type SignUpFormValues = z.infer<typeof SignUpFormSchema>

export type FormState = {
    success: boolean;
    message: string;
    data?: {
        identifier?: string;
        username?: string;
        email?: string;
        password?: string;
    },
    strapiErrors?: StrapiError | null;
    zodErrors?: {
        identifier?: string[];
        username?: string[];
        email?: string[];
        password?: string[];
    } | null;
}