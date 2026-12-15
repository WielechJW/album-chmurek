'use client';

import { useQueryStates } from 'nuqs';
import { useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { journalSearchParams } from './search-params';

export function ClearWeatherFilter() {
    const [isPending, startTransition] = useTransition();
    const [, setSearchParams] = useQueryStates(journalSearchParams, {
        shallow: false,
        startTransition,
    });

    return (
        <Button
            type="button"
            disabled={isPending}
            onClick={() => setSearchParams({ pogoda: null })}
        >
            {isPending ? 'Czyszczenie…' : 'Wyczyść filtry'}
        </Button>
    );
}
