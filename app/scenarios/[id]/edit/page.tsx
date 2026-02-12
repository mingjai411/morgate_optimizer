import { getScenario, updateScenario } from '@/app/actions/scenarios';
import { ScenarioForm } from '@/components/calculator/ScenarioForm';
import { notFound } from 'next/navigation';

export default async function EditScenarioPage({ params }: { params: { id: string } }) {
    const scenario = await getScenario(params.id);

    if (!scenario) {
        notFound();
    }

    const updateAction = updateScenario.bind(null, scenario.id);

    return (
        <div className="container mx-auto p-4 md:p-8 max-w-4xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Edit Scenario</h1>
                <p className="text-muted-foreground">Modify your mortgage details and investment strategy.</p>
            </div>
            <ScenarioForm action={updateAction} initialData={scenario} submitLabel="Update Scenario" />
        </div>
    );
}
