'use client';

import { useState } from 'react';
import { MortgageScenario } from '@prisma/client';
import { calculateMortgage } from '@/lib/financial-calculations';
import { ComparisonCharts } from './ComparisonCharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';

// Simple Checkbox since I didn't create one in ui folder yet
function SimpleCheckbox({ id, checked, onCheckedChange }: { id: string, checked: boolean, onCheckedChange: (c: boolean) => void }) {
    return (
        <input
            type="checkbox"
            id={id}
            checked={checked}
            onChange={(e) => onCheckedChange(e.target.checked)}
            className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
        />
    )
}

type ComparisonContainerProps = {
    scenarios: MortgageScenario[];
};

export function ComparisonContainer({ scenarios }: ComparisonContainerProps) {
    const [selectedIds, setSelectedIds] = useState<string[]>([]);

    const toggleScenario = (id: string, checked: boolean) => {
        if (checked) {
            if (selectedIds.length >= 3) return; // Max 3
            setSelectedIds([...selectedIds, id]);
        } else {
            setSelectedIds(selectedIds.filter((sid) => sid !== id));
        }
    };

    const selectedScenarios = scenarios.filter((s) => selectedIds.includes(s.id));

    const calculatedScenarios = selectedScenarios.map((s) => {
        const result = calculateMortgage({
            purchasePrice: s.purchase_price,
            downPayment: s.down_payment,
            interestRate: s.interest_rate,
            amortizationYears: s.amortization_years,
            extraMonthlyPayment: s.extra_monthly_payment,
            annualLumpSum: s.annual_lump_sum,
            investmentInitial: s.investment_initial,
            investmentReturn: s.investment_return,
            appreciationRate: s.appreciation_rate,
            inflationRate: s.inflation_rate,
        });
        return {
            id: s.id,
            name: s.name,
            yearlySummary: result.yearlySummary
        };
    });

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Select Scenarios to Compare (Max 3)</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {scenarios.map((scenario) => (
                            <div key={scenario.id} className="flex items-center space-x-2">
                                <SimpleCheckbox
                                    id={scenario.id}
                                    checked={selectedIds.includes(scenario.id)}
                                    onCheckedChange={(checked) => toggleScenario(scenario.id, checked)}
                                />
                                <Label htmlFor={scenario.id} className="cursor-pointer">
                                    {scenario.name}
                                    <span className="block text-xs text-muted-foreground">
                                        ${scenario.purchase_price.toLocaleString()} • {scenario.interest_rate}%
                                    </span>
                                </Label>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {calculatedScenarios.length > 0 ? (
                <ComparisonCharts scenarios={calculatedScenarios} />
            ) : (
                <div className="text-center p-12 border rounded-lg border-dashed text-muted-foreground">
                    Select at least one scenario to view comparison.
                </div>
            )}
        </div>
    );
}
