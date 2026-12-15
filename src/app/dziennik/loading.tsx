import { WEATHERS } from '@/lib/clouds/schemas';

export default function JournalLoading() {
    return (
        <>
            <output className="sr-only">Ładowanie dziennika obserwacji…</output>
            <div
                className="mx-auto flex max-w-3xl flex-col gap-6 motion-safe:animate-pulse"
                aria-busy
            >
                <div className="flex flex-col gap-1">
                    <div className="h-10 w-72 max-w-full rounded-full bg-surface-container-variant" />
                    <div className="h-6 w-80 max-w-full rounded-full bg-surface-container-variant" />
                </div>

                <div>
                    <div className="mb-2 h-6 w-20 rounded-full bg-surface-container-variant" />
                    <div className="flex flex-wrap gap-2">
                        {[null, ...WEATHERS].map((weather) => (
                            <div
                                key={weather ?? 'all'}
                                className="h-8 w-28 rounded-full bg-surface-container-variant"
                            />
                        ))}
                    </div>
                </div>

                <div className="grid gap-4">
                    {Array.from({ length: 6 }, (_, index) => (
                        <div
                            key={index}
                            className="flex items-start gap-3 rounded-3xl border-2 border-outline-variant bg-surface-container p-4 md:gap-5 md:p-5"
                        >
                            <div className="size-16 rounded-full bg-surface-container-variant md:size-28" />
                            <div className="flex flex-1 flex-col gap-3">
                                <div className="h-6 w-1/2 rounded-full bg-surface-container-variant" />
                                <div className="h-4 w-2/3 rounded-full bg-surface-container-variant" />
                                <div className="h-4 w-3/4 rounded-full bg-surface-container-variant" />
                                <div className="h-5 rounded-full bg-surface-container-variant" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
