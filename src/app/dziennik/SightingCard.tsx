import { CalendarDaysIcon, MapPinIcon } from 'lucide-react';
import Image from 'next/image';
import { RarityBadge, rarityCardClassNames } from '@/components/RarityBadge';
import type { Sighting } from '@/lib/sightings/schemas';
import { cn, formatDate } from '@/lib/utils';

export function SightingCard({ sighting }: { sighting: Sighting }) {
    const { cloud, spottedOn, place, note } = sighting;

    return (
        <article
            className={cn(
                'flex h-full flex-wrap items-start gap-3 rounded-3xl border-2 p-4 md:gap-5 md:p-5',
                rarityCardClassNames[cloud.rarity],
            )}
        >
            <Image
                src={cloud.imageUrl}
                alt=""
                width={220}
                height={235}
                className="h-auto w-16 shrink-0 md:w-28"
            />
            <div className="flex min-w-0 grow basis-40 flex-col gap-2 wrap-anywhere">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-lg font-bold">{cloud.name}</h2>
                    <RarityBadge rarity={cloud.rarity} />
                </div>

                <dl className="grid gap-1 text-sm text-on-surface-variant">
                    <dt className="sr-only">Data obserwacji</dt>
                    <dd className="flex items-start gap-2">
                        <CalendarDaysIcon
                            className="mt-0.5 size-4 shrink-0"
                            aria-hidden
                        />
                        <time dateTime={spottedOn}>
                            {formatDate(spottedOn)}
                        </time>
                    </dd>
                    <dt className="sr-only">Miejsce obserwacji</dt>
                    <dd className="flex items-start gap-2">
                        <MapPinIcon
                            className="mt-0.5 size-4 shrink-0"
                            aria-hidden
                        />
                        {place}
                    </dd>
                </dl>

                {note && <p className="whitespace-pre-wrap">{note}</p>}
            </div>
        </article>
    );
}
