import type { Metadata } from 'next';
import { SightingList } from './SightingList';

export const metadata: Metadata = {
    title: 'Dziennik obserwacji',
    description: 'Zobacz, kiedy i gdzie udało się wypatrzyć chmurki z albumu.',
};

export default function JournalPage() {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold">Dziennik obserwacji</h1>
                <p className="text-on-surface-variant">
                    Zobacz, gdzie i kiedy wypatrzono chmurki.
                </p>
            </div>

            <SightingList />
        </div>
    );
}
