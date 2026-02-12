import { getScenarios } from '@/app/actions/scenarios';
import { ComparisonContainer } from '@/components/visualization/ComparisonContainer';

export default async function ComparePage() {
    const scenarios = await getScenarios();

    if (scenarios.length === 0) {
        return (
            <div className="container mx-auto p-8 text-center">
                <h1 className="text-2xl font-bold mb-4">No Scenarios Found</h1>
                <p>Create some scenarios first to compare them.</p>
            </div>
        )
    }

    return (
        <div className="container mx-auto p-4 md:p-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Compare Scenarios</h1>
                <p className="text-muted-foreground">Select up to 3 scenarios to analyze side-by-side.</p>
            </div>
            <ComparisonContainer scenarios={scenarios} />
        </div>
    );
}
