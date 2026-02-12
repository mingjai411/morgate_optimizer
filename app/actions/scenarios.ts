'use server';

import { z } from 'zod';
import prisma from '@/lib/prisma';
import { verifySession } from '@/lib/auth';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

const ScenarioSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    purchasePrice: z.coerce.number().min(0),
    downPayment: z.coerce.number().min(0),
    interestRate: z.coerce.number().min(0),
    amortizationYears: z.coerce.number().int().min(1),
    termYears: z.coerce.number().int().min(1),
    extraMonthlyPayment: z.coerce.number().min(0).optional(),
    annualLumpSum: z.coerce.number().min(0).optional(),
    investmentInitial: z.coerce.number().min(0).optional(),
    investmentReturn: z.coerce.number().min(0).optional(),
    appreciationRate: z.coerce.number().min(0).optional(),
    inflationRate: z.coerce.number().min(0).optional(),
});

export async function createScenario(prevState: { errors?: Record<string, string[]> } | undefined | null, formData: FormData) {
    const session = await verifySession();
    if (!session) return { errors: { _form: ['Not authenticated'] } };

    const parsed = ScenarioSchema.safeParse(Object.fromEntries(formData));

    if (!parsed.success) {
        return { errors: parsed.error.flatten().fieldErrors };
    }

    const data = parsed.data;

    try {
        await prisma.mortgageScenario.create({
            data: {
                user_id: session.userId as string,
                name: data.name,
                purchase_price: data.purchasePrice,
                down_payment: data.downPayment,
                interest_rate: data.interestRate,
                amortization_years: data.amortizationYears,
                term_years: data.termYears,
                extra_monthly_payment: data.extraMonthlyPayment || 0,
                annual_lump_sum: data.annualLumpSum || 0,
                investment_initial: data.investmentInitial || 0,
                investment_return: data.investmentReturn || 0,
                appreciation_rate: data.appreciationRate || 0,
                inflation_rate: data.inflationRate || 0,
            },
        });
    } catch {
        return { errors: { _form: ['Failed to create scenario'] } };
    }

    revalidatePath('/dashboard');
    redirect('/dashboard');
}

export async function deleteScenario(id: string) {
    const session = await verifySession();
    if (!session) return { error: 'Not authenticated' };

    try {
        const scenario = await prisma.mortgageScenario.findUnique({
            where: { id },
        });

        if (!scenario || scenario.user_id !== session.userId) {
            return { error: 'Not authorized' };
        }

        await prisma.mortgageScenario.delete({
            where: { id },
        });

        revalidatePath('/dashboard');
        return { success: true };
    } catch {
        return { error: 'Failed to delete scenario' };
    }
}

export async function getScenarios() {
    const session = await verifySession();
    if (!session) redirect('/login');

    const scenarios = await prisma.mortgageScenario.findMany({
        where: { user_id: session.userId as string },
        orderBy: { created_at: 'desc' },
    });

    return scenarios;
}

export async function getScenario(id: string) {
    const session = await verifySession();
    if (!session) redirect('/login');

    const scenario = await prisma.mortgageScenario.findUnique({
        where: { id },
    });

    if (!scenario || scenario.user_id !== session.userId) {
        return null;
    }

    return scenario;
}

export async function updateScenario(id: string, prevState: { errors?: Record<string, string[]> } | undefined | null, formData: FormData) {
    const session = await verifySession();
    if (!session) return { errors: { _form: ['Not authenticated'] } };

    const parsed = ScenarioSchema.safeParse(Object.fromEntries(formData));

    if (!parsed.success) {
        return { errors: parsed.error.flatten().fieldErrors };
    }

    const data = parsed.data;

    try {
        const scenario = await prisma.mortgageScenario.findUnique({ where: { id } });
        if (!scenario || scenario.user_id !== session.userId) {
            return { errors: { _form: ['Not authorized'] } };
        }

        await prisma.mortgageScenario.update({
            where: { id },
            data: {
                name: data.name,
                purchase_price: data.purchasePrice,
                down_payment: data.downPayment,
                interest_rate: data.interestRate,
                amortization_years: data.amortizationYears,
                term_years: data.termYears,
                extra_monthly_payment: data.extraMonthlyPayment || 0,
                annual_lump_sum: data.annualLumpSum || 0,
                investment_initial: data.investmentInitial || 0,
                investment_return: data.investmentReturn || 0,
                appreciation_rate: data.appreciationRate || 0,
                inflation_rate: data.inflationRate || 0,
            },
        });
    } catch {
        return { errors: { _form: ['Failed to update scenario'] } };
    }

    revalidatePath('/dashboard');
    redirect('/dashboard');
}
