'use client';

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    BarChart,
    Bar
} from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { YearlySummary } from '@/lib/financial-calculations';

type ComparisonData = {
    year: number;
    [key: string]: number; // scenarioName: value
};

type ComparisonChartsProps = {
    scenarios: { id: string; name: string; yearlySummary: YearlySummary[] }[];
};

const COLORS = ['#8884d8', '#82ca9d', '#ff7300', '#d0ed57', '#a4de6c'];

export function ComparisonCharts({ scenarios }: ComparisonChartsProps) {
    // Transform data for charts
    // We need an array of objects like { year: 1, 'Scenario A': 1000, 'Scenario B': 2000 }
    const maxYears = Math.max(...scenarios.map(s => s.yearlySummary.length));

    const netWorthData: ComparisonData[] = [];
    const mortgageBalanceData: ComparisonData[] = [];

    for (let i = 0; i < maxYears; i++) {
        const year = i + 1;
        const nwPoint: ComparisonData = { year };
        const mbPoint: ComparisonData = { year };

        scenarios.forEach(s => {
            const summary = s.yearlySummary.find(y => y.year === year);
            if (summary) {
                nwPoint[s.name] = summary.netWorth;
                mbPoint[s.name] = summary.mortgageBalance;
            } else {
                // If scenario ended (paid off), use last values? 
                // For net worth it continues growing. Impl logic handles full simulation.
                // If specific logic truncated array, we might miss data.
                // My impl for calculateMortgage returns array up to term end?
                // My Verify script showed 5 years. Amortization years sets the loop.
                // So if term is 30 years, we get 30 items.
                const last = s.yearlySummary[s.yearlySummary.length - 1];
                if (last && last.year < year) {
                    // Extrapolate? Or just use last value?
                    // Ideally logic handles it.
                    nwPoint[s.name] = last.netWorth; // Net worth might grow?
                    mbPoint[s.name] = 0;
                }
            }
        });
        netWorthData.push(nwPoint);
        mortgageBalanceData.push(mbPoint);
    }

    return (
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Net Worth Comparison</CardTitle>
                    <CardDescription>Projected wealth over time</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-[400px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={netWorthData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="year" />
                                <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
                                <Tooltip formatter={(value: number | undefined | string) => typeof value === 'number' ? `$${value.toLocaleString()}` : value} />
                                <Legend />
                                {scenarios.map((s, index) => (
                                    <Line
                                        key={s.id}
                                        type="monotone"
                                        dataKey={s.name}
                                        stroke={COLORS[index % COLORS.length]}
                                        strokeWidth={2}
                                        dot={false}
                                    />
                                ))}
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Mortgage Balance Comparison</CardTitle>
                        <CardDescription>Principal remaining over time</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={mortgageBalanceData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="year" />
                                    <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
                                    <Tooltip formatter={(value: number | undefined | string) => typeof value === 'number' ? `$${value.toLocaleString()}` : value} />
                                    <Legend />
                                    {scenarios.map((s, index) => (
                                        <Line
                                            key={s.id}
                                            type="monotone"
                                            dataKey={s.name}
                                            stroke={COLORS[index % COLORS.length]}
                                            strokeWidth={2}
                                            dot={false}
                                        />
                                    ))}
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Total Interest Paid</CardTitle>
                        <CardDescription>Comparison at full term</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={scenarios.map(s => ({
                                    name: s.name,
                                    interest: s.yearlySummary[s.yearlySummary.length - 1]?.totalInterestPaid || 0
                                }))}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
                                    <Tooltip formatter={(value: number | undefined | string) => typeof value === 'number' ? `$${value.toLocaleString()}` : value} />
                                    <Legend />
                                    <Bar dataKey="interest" fill="#ff7300" name="Total Interest" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
