import Link from 'next/link';
import { getSession } from '@/lib/auth';
import { logout } from '@/app/actions/auth';
import { Button } from '@/components/ui/button';
import { Calculator } from 'lucide-react';

export async function Navbar() {
    const session = await getSession();

    return (
        <nav className="border-b bg-background">
            <div className="container flex h-16 items-center justify-between px-4 md:px-6">
                <Link className="flex items-center gap-2 font-bold text-lg" href="/">
                    <Calculator className="h-6 w-6" />
                    <span>Mortgage Opt</span>
                </Link>
                <div className="flex gap-4">
                    {session ? (
                        <>
                            <Link href="/dashboard">
                                <Button variant="ghost">Dashboard</Button>
                            </Link>
                            <form action={logout}>
                                <Button variant="outline">Logout</Button>
                            </form>
                        </>
                    ) : (
                        <>
                            <Link href="/login">
                                <Button variant="ghost">Login</Button>
                            </Link>
                            <Link href="/signup">
                                <Button>Sign Up</Button>
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
