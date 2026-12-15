import type { Metadata } from 'next';
import { JournalHeader } from './JournalHeader';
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
        <div className="mx-auto flex max-w-3xl flex-col gap-6">
            <JournalHeader />
            <WeatherFilter />
            <SightingList weather={pogoda} />
        </div>
    );
}
