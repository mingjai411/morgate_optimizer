import { getScenario } from '@/app/actions/scenarios';
import { ResultsCharts } from '@/components/visualization/ResultsCharts';
import { calculateMortgage } from '@/lib/financial-calculations';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { format } from 'date-fns';

export default async function ScenarioResultsPage({ params }: { params: { id: string } }) {
    const scenario = await getScenario(params.id);

    if (!scenario) {
        notFound();
    }

    const result = calculateMortgage({
        purchasePrice: scenario.purchase_price,
        downPayment: scenario.down_payment,
        interestRate: scenario.interest_rate,
        amortizationYears: scenario.amortization_years,
        extraMonthlyPayment: scenario.extra_monthly_payment,
        annualLumpSum: scenario.annual_lump_sum,
        investmentInitial: scenario.investment_initial,
        investmentReturn: scenario.investment_return,
        appreciationRate: scenario.appreciation_rate,
        inflationRate: scenario.inflation_rate,
    });

    return (
        <div className="container mx-auto p-4 md:p-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">{scenario.name}</h1>
                <p className="text-muted-foreground">Detailed financial projections and analysis.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Monthly Payment</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">${result.monthlyPayment.toFixed(2)}</div>
                        <p className="text-xs text-muted-foreground">Original principal and interest</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Interest</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">${result.totalInterest.toFixed(0)}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Payoff Date</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{format(result.payoffDate, 'MMM yyyy')}</div>
                        <p className="text-xs text-muted-foreground">{result.payoffMonth} months</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Net Worth (Year 30)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            ${result.yearlySummary[result.yearlySummary.length - 1]?.netWorth.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <ResultsCharts data={result.yearlySummary} />
        </div>
    );
}
