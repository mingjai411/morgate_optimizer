'use client';

import { useFormState } from 'react-dom';
import { signup } from '@/app/actions/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';

const initialState = {
    errors: {} as {
        email?: string[];
        password?: string[];
    },
};

export function SignupForm() {
    const [state, formAction] = useFormState(signup, initialState);

    return (
        <form action={formAction} className="space-y-4 w-full max-w-sm mx-auto p-6 border rounded-lg shadow-sm bg-card">
            <div className="space-y-2 text-center">
                <h1 className="text-2xl font-bold">Sign Up</h1>
                <p className="text-sm text-muted-foreground">Create an account to save your scenarios</p>
            </div>
            <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" placeholder="m@example.com" required type="email" />
                {state?.errors?.email && <p className="text-sm text-destructive">{state.errors.email}</p>}
            </div>
            <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" name="password" required type="password" minLength={6} />
                {state?.errors?.password && <p className="text-sm text-destructive">{state.errors.password}</p>}
            </div>
            <Button className="w-full" type="submit">Sign Up</Button>
            <div className="mt-4 text-center text-sm">
                Already have an account?{" "}
                <Link href="/login" className="underline">
                    Login
                </Link>
            </div>
        </form>
    );
}
