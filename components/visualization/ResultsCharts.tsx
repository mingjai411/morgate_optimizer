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
    AreaChart,
    Area
} from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { YearlySummary } from '@/lib/financial-calculations';

type ResultsChartsProps = {
    data: YearlySummary[];
};

export function ResultsCharts({ data }: ResultsChartsProps) {
    return (
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Net Worth Projection</CardTitle>
                    <CardDescription>Property Equity + Investment Value - Mortgage Balance</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="year" label={{ value: 'Year', position: 'insideBottomRight', offset: -5 }} />
                                <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
                                <Tooltip formatter={(value: number | undefined | string) => typeof value === 'number' ? `$${value.toLocaleString()}` : value} />
                                <Legend />
                                <Area type="monotone" dataKey="netWorth" stackId="1" stroke="#8884d8" fill="#8884d8" name="Net Worth" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Mortgage Balance vs Investment</CardTitle>
                        <CardDescription>Debt reduction vs Asset accumulation</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={data}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="year" />
                                    <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
                                    <Tooltip formatter={(value: number | undefined | string) => typeof value === 'number' ? `$${value.toLocaleString()}` : value} />
                                    <Legend />
                                    <Line type="monotone" dataKey="mortgageBalance" stroke="#ff7300" name="Mortgage Balance" />
                                    <Line type="monotone" dataKey="investmentValue" stroke="#82ca9d" name="Investment Value" />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Equity vs Debt</CardTitle>
                        <CardDescription>Owership stake over time</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={data}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="year" />
                                    <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
                                    <Tooltip formatter={(value: number | undefined | string) => typeof value === 'number' ? `$${value.toLocaleString()}` : value} />
                                    <Legend />
                                    <Area type="monotone" dataKey="equity" stackId="1" stroke="#82ca9d" fill="#82ca9d" name="Equity" />
                                    <Area type="monotone" dataKey="mortgageBalance" stackId="1" stroke="#ff7300" fill="#ff7300" name="Debt" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
