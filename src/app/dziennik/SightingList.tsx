import type { Weather } from '@/lib/clouds/schemas';
import { getSightings } from '@/lib/sightings/queries';
import { SightingCard } from './SightingCard';

export async function SightingList({
    weather,
}: {
    weather: readonly Weather[];
}) {
    const sightings = await getSightings({ weather });

    return (
        <ol className="grid gap-4 lg:grid-cols-2">
            {sightings.map((sighting) => (
                <li key={sighting.id}>
                    <SightingCard sighting={sighting} />
                </li>
            ))}
        </ol>
    );
}
