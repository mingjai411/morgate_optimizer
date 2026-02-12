'use client';

import { deleteScenario } from '@/app/actions/scenarios';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { MortgageScenario } from '@prisma/client';
import Link from 'next/link';
import { useTransition } from 'react';

type ScenarioListProps = {
    scenarios: MortgageScenario[];
};

export function ScenarioList({ scenarios }: ScenarioListProps) {
    const [isPending, startTransition] = useTransition();

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this scenario?')) {
            startTransition(async () => {
                await deleteScenario(id);
            });
        }
    };

    if (scenarios.length === 0) {
        return (
            <div className="text-center p-8 border rounded-lg border-dashed">
                <h3 className="text-lg font-medium">No scenarios found</h3>
                <p className="text-muted-foreground mb-4">Create your first mortgage scenario to get started.</p>
                <Link href="/scenarios/new">
                    <Button>Create Scenario</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {scenarios.map((scenario) => (
                <Card key={scenario.id}>
                    <CardHeader>
                        <CardTitle>{scenario.name}</CardTitle>
                        <CardDescription>
                            ${scenario.purchase_price.toLocaleString()} • {scenario.interest_rate}% • {scenario.amortization_years} years
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="text-sm space-y-1">
                            <div className="flex justify-between">
                                <span>Principal:</span>
                                <span>${(scenario.purchase_price - scenario.down_payment).toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Initial Investment:</span>
                                <span>${scenario.investment_initial.toLocaleString()}</span>
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                        <Link href={`/scenarios/${scenario.id}`}>
                            <Button variant="outline" size="sm">View</Button>
                        </Link>
                        <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDelete(scenario.id)}
                            disabled={isPending}
                        >
                            Delete
                        </Button>
                    </CardFooter>
                </Card>
            ))}
            <Link href="/scenarios/new" className="flex items-center justify-center p-6 border-2 border-dashed rounded-xl hover:bg-accent/50 transition-colors">
                <div className="text-center font-medium">+ Create New</div>
            </Link>
        </div>
    );
}
