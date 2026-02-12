import { createScenario } from '@/app/actions/scenarios';
import { ScenarioForm } from '@/components/calculator/ScenarioForm';

export default function NewScenarioPage() {
    return (
        <div className="container mx-auto p-4 md:p-8 max-w-4xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Create New Scenario</h1>
                <p className="text-muted-foreground">Enter the details of your mortgage and investment strategy.</p>
            </div>
            <ScenarioForm action={createScenario} />
        </div>
    );
}
