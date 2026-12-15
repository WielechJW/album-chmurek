'use client';

import { useQueryStates } from 'nuqs';
import { useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { RARITIES, rarityLabels } from '@/lib/clouds/schemas';
import { collectionSearchParams } from './search-params';

const options = [null, ...RARITIES];

export function RarityFilter() {
    const [isPending, startTransition] = useTransition();
    const [{ rzadkosc }, setSearchParams] = useQueryStates(
        collectionSearchParams,
        { shallow: false, startTransition },
    );

    return (
        <fieldset className="flex flex-wrap gap-2">
            <legend className="sr-only">Rzadkość</legend>
            {options.map((rarity) => (
                <Button
                    key={rarity ?? 'all'}
                    size="sm"
                    variant={rarity === rzadkosc ? 'primary' : 'outline'}
                    aria-pressed={rarity === rzadkosc}
                    onClick={() => setSearchParams({ rzadkosc: rarity })}
                >
                    {rarity === null ? 'Wszystkie' : rarityLabels[rarity]}
                </Button>
            ))}
            <output className="h-6 w-20 self-center text-sm text-on-surface-variant">
                {isPending ? 'Filtrowanie…' : ''}
            </output>
        </fieldset>
    );
}
