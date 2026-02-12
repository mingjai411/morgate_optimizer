'use server';

import { z } from 'zod';
import { hash, compare } from 'bcryptjs';
import prisma from '@/lib/prisma';
import { createSession, deleteSession } from '@/lib/auth';
import { redirect } from 'next/navigation';

const SignupSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});

const LoginSchema = z.object({
    email: z.string().email(),
    password: z.string(),
});

export async function signup(prevState: { errors?: Record<string, string[]> } | undefined | null, formData: FormData) {
    const result = SignupSchema.safeParse(Object.fromEntries(formData));

    if (!result.success) {
        return {
            errors: result.error.flatten().fieldErrors,
        };
    }

    const { email, password } = result.data;

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
        where: { email },
    });

    if (existingUser) {
        return {
            errors: {
                email: ['User already exists.'],
            },
        };
    }

    const passwordHash = await hash(password, 10);

    const user = await prisma.user.create({
        data: {
            email,
            password_hash: passwordHash,
        },
    });

    await createSession(user.id, user.email);
    redirect('/dashboard');
}

export async function login(prevState: { errors?: Record<string, string[]> } | undefined | null, formData: FormData) {
    const result = LoginSchema.safeParse(Object.fromEntries(formData));

    if (!result.success) {
        return {
            errors: result.error.flatten().fieldErrors,
        };
    }

    const { email, password } = result.data;

    const user = await prisma.user.findUnique({
        where: { email },
    });

    if (!user || !(await compare(password, user.password_hash))) {
        return {
            errors: {
                email: ['Invalid email or password.'],
            },
        };
    }

    await createSession(user.id, user.email);
    redirect('/dashboard');
}

export async function logout() {
    await deleteSession();
    redirect('/login');
}
