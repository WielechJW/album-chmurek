import type { Metadata } from 'next';
import { loadJournalSearchParams } from './search-params';
import { SightingList } from './SightingList';
import { WeatherFilter } from './WeatherFilter';

export const metadata: Metadata = {
    title: 'Dziennik obserwacji',
    description: 'Zobacz, kiedy i gdzie udało się wypatrzyć chmurki z albumu.',
};

export default async function JournalPage({
    searchParams,
}: PageProps<'/dziennik'>) {
    const { pogoda } = await loadJournalSearchParams(searchParams);

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold">Dziennik obserwacji</h1>
                <p className="text-on-surface-variant">
                    Zobacz, gdzie i kiedy wypatrzono chmurki.
                </p>
            </div>

            <WeatherFilter />
            <SightingList weather={pogoda} />
        </div>
    );
}
