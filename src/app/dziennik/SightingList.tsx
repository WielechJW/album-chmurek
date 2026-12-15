import { getSightings } from '@/lib/sightings/queries';
import { SightingCard } from './SightingCard';

export async function SightingList() {
    const sightings = await getSightings();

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
