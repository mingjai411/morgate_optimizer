'use client';

import { useFormState } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MortgageScenario } from '@prisma/client';

type ScenarioFormProps = {
    action: (state: { errors?: Record<string, string[]> } | undefined, payload: FormData) => Promise<{ errors?: Record<string, string[]> } | undefined>;
    initialData?: MortgageScenario;
    submitLabel?: string;
};

const initialState = {
    errors: {},
};

export function ScenarioForm({ action, initialData, submitLabel = 'Save Scenario' }: ScenarioFormProps) {
    const [state, formAction] = useFormState(action, initialState);

    return (
        <form action={formAction} className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Property Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Scenario Name</Label>
                            <Input id="name" name="name" defaultValue={initialData?.name} required placeholder="e.g. Dream House" />
                            {state?.errors?.name && <p className="text-sm text-destructive">{state.errors.name}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="purchasePrice">Purchase Price ($)</Label>
                            <Input id="purchasePrice" name="purchasePrice" type="number" step="0.01" defaultValue={initialData?.purchase_price} required />
                            {state?.errors?.purchasePrice && <p className="text-sm text-destructive">{state.errors.purchasePrice}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="downPayment">Down Payment ($)</Label>
                            <Input id="downPayment" name="downPayment" type="number" step="0.01" defaultValue={initialData?.down_payment} required />
                            {state?.errors?.downPayment && <p className="text-sm text-destructive">{state.errors.downPayment}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="appreciationRate">Property Appreciation (% Annual)</Label>
                            <Input id="appreciationRate" name="appreciationRate" type="number" step="0.01" defaultValue={initialData?.appreciation_rate ?? 3} />
                            {state?.errors?.appreciationRate && <p className="text-sm text-destructive">{state.errors.appreciationRate}</p>}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Mortgage Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="interestRate">Interest Rate (%)</Label>
                            <Input id="interestRate" name="interestRate" type="number" step="0.01" defaultValue={initialData?.interest_rate} required />
                            {state?.errors?.interestRate && <p className="text-sm text-destructive">{state.errors.interestRate}</p>}
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="amortizationYears">Amortization (Years)</Label>
                                <Input id="amortizationYears" name="amortizationYears" type="number" defaultValue={initialData?.amortization_years ?? 30} required />
                                {state?.errors?.amortizationYears && <p className="text-sm text-destructive">{state.errors.amortizationYears}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="termYears">Term (Years)</Label>
                                <Input id="termYears" name="termYears" type="number" defaultValue={initialData?.term_years ?? 5} required />
                                {state?.errors?.termYears && <p className="text-sm text-destructive">{state.errors.termYears}</p>}
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="extraMonthlyPayment">Extra Monthly Payment ($)</Label>
                            <Input id="extraMonthlyPayment" name="extraMonthlyPayment" type="number" step="0.01" defaultValue={initialData?.extra_monthly_payment ?? 0} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="annualLumpSum">Annual Lump Sum Payment ($)</Label>
                            <Input id="annualLumpSum" name="annualLumpSum" type="number" step="0.01" defaultValue={initialData?.annual_lump_sum ?? 0} />
                        </div>
                    </CardContent>
                </Card>

                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>Investment Strategy (Comparison)</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-6 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="investmentInitial">Initial Investment ($)</Label>
                            <Input id="investmentInitial" name="investmentInitial" type="number" step="0.01" defaultValue={initialData?.investment_initial ?? 0} />
                            <p className="text-xs text-muted-foreground">Amount you would invest if not buying immediately, or current savings.</p>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="investmentReturn">Expected Annual Return (%)</Label>
                            <Input id="investmentReturn" name="investmentReturn" type="number" step="0.01" defaultValue={initialData?.investment_return ?? 7} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="inflationRate">Inflation Rate (%)</Label>
                            <Input id="inflationRate" name="inflationRate" type="number" step="0.01" defaultValue={initialData?.inflation_rate ?? 2} />
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="flex justify-end gap-4">
                <Button size="lg" type="submit">{submitLabel}</Button>
            </div>
        </form>
    );
}
