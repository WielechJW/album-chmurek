'use client';

import { useQueryStates } from 'nuqs';
import { useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { journalSearchParams } from './search-params';
import { allWeatherButtonId } from './WeatherFilter';

export function ClearWeatherFilter() {
    const [isPending, startTransition] = useTransition();
    const [, setSearchParams] = useQueryStates(journalSearchParams, {
        shallow: false,
        startTransition,
    });

    function clearFilter() {
        setSearchParams({ pogoda: null });
        // This button disappears with the empty state, so move the focus.
        document.getElementById(allWeatherButtonId)?.focus();
    }

    return (
        <Button type="button" disabled={isPending} onClick={clearFilter}>
            {isPending ? 'Czyszczenie…' : 'Wyczyść filtry'}
        </Button>
    );
}
