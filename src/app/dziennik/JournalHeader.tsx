import { getClouds } from '@/lib/clouds/queries';
import { getRole } from '@/lib/session/role';
import { getToday } from '@/lib/sightings/today';
import { AddSightingDialog } from './AddSightingDialog';

export async function JournalHeader() {
    const role = await getRole();
    const clouds =
        role === 'observer' ? await getClouds({ rarity: null }) : null;

    return (
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold">Dziennik obserwacji</h1>
                <p className="text-on-surface-variant">
                    Zobacz, gdzie i kiedy wypatrzono chmurki.
                </p>
            </div>
            {clouds && (
                <AddSightingDialog
                    clouds={clouds.map(({ id, name }) => ({ id, name }))}
                    today={getToday()}
                />
            )}
        </div>
    );
}
