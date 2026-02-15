'use server'

import { z } from "zod";
import { FormState, SignUpFormSchema } from "@/validations/auth";
import { registerUserService } from "@/lib/strapi";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const cookieConfig = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    domain: process.env.NODE_ENV === 'production' ? '.agustin-dev.com' : '.localhost',
    sameSite: true,
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
}


export async function registerUserAction(prevState: FormState, formData: FormData): Promise<FormState>{
    
    const fields = {
        username: formData.get('username') as string,
        email: formData.get('email') as string,
        password: formData.get('password') as string
    }

    const validatedFields = SignUpFormSchema.safeParse(fields)

    if(!validatedFields.success){
        return {
            success: false,
            message: "Validation failed",
            strapiErrors: null,
            zodErrors: z.flattenError(validatedFields.error).fieldErrors,
            data: fields,
        }
    }

    const response = await registerUserService(validatedFields.data)

    if(!response || response.error){
        return {
            success: false,
            message: "Registration failed",
            strapiErrors: response.error || {
                status: 500,
                name: "Internal Server Error",
                message: "Unknown error",
                details: {}
            },
            zodErrors: null,
            data:fields
        }
    }

    const { jwt, user } = response;

    if(!jwt || !user){
        return {
            success: false,
            message: "Registration failed",
            strapiErrors: {
                status: 500,
                name: "Internal Server Error",
                message: "Unknown error",
                details: {}
            },
            zodErrors: null,
            data:fields
        }
    }

    const cookieStore = await cookies();
    cookieStore.set('jwt', jwt, cookieConfig);
    cookieStore.set('user', JSON.stringify(user), cookieConfig);

    redirect('/dashboard');
}

export async function loginUserAction(prevState: unknown, formData: FormData){
    console.log(formData)
}