import { getScenarios } from '@/app/actions/scenarios';
import { ScenarioList } from '@/components/dashboard/ScenarioList';

export default async function DashboardPage() {
    const scenarios = await getScenarios();

    return (
        <div className="container mx-auto p-4 md:p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                    <p className="text-muted-foreground">Manage your mortgage scenarios and compare outcomes.</p>
                </div>
            </div>
            <ScenarioList scenarios={scenarios} />
        </div>
    );
}
