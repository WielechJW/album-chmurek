import Image from 'next/image';
import type { Weather } from '@/lib/clouds/schemas';
import { getSightings } from '@/lib/sightings/queries';
import { ClearWeatherFilter } from './ClearWeatherFilter';
import { SightingCard } from './SightingCard';

export async function SightingList({
    weather,
}: {
    weather: readonly Weather[];
}) {
    const sightings = await getSightings({ weather });

    if (sightings.length === 0) {
        const filtered = weather.length > 0;

        return (
            <div className="flex flex-col items-center gap-4 py-8 text-center">
                <Image
                    src="/chmurki/mgielka.svg"
                    alt=""
                    width={110}
                    height={118}
                />
                <h2 className="text-xl font-bold" aria-live="polite">
                    {filtered
                        ? 'Brak obserwacji dla wybranej pogody'
                        : 'Nie ma jeszcze żadnych obserwacji'}
                </h2>
                {filtered && <ClearWeatherFilter />}
            </div>
        );
    }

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
