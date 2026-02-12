'use client';

import { useFormState } from 'react-dom';
import { login } from '@/app/actions/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';

const initialState: { errors?: Record<string, string[]> } = {
    errors: {},
};

export function LoginForm() {
    const [state, formAction] = useFormState(login, initialState);

    return (
        <form action={formAction} className="space-y-4 w-full max-w-sm mx-auto p-6 border rounded-lg shadow-sm bg-card">
            <div className="space-y-2 text-center">
                <h1 className="text-2xl font-bold">Login</h1>
                <p className="text-sm text-muted-foreground">Enter your email below to login to your account</p>
            </div>
            <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" placeholder="m@example.com" required type="email" />
                {state?.errors?.email && <p className="text-sm text-destructive">{state.errors.email}</p>}
            </div>
            <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" name="password" required type="password" />
                {state.errors?.password && <p className="text-sm text-destructive">{state.errors.password}</p>}
            </div>
            <Button className="w-full" type="submit">Login</Button>
            <div className="mt-4 text-center text-sm">
                Don&apos;t have an account?{" "}
                <Link href="/signup" className="underline">
                    Sign up
                </Link>
            </div>
        </form>
    );
}
