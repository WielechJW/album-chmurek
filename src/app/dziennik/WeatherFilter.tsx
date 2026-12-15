'use client';

import {
    CheckIcon,
    CloudFogIcon,
    CloudIcon,
    CloudLightningIcon,
    CloudRainIcon,
    type LucideIcon,
    SnowflakeIcon,
    SunIcon,
    WindIcon,
} from 'lucide-react';
import { useQueryStates } from 'nuqs';
import { useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { type Weather, weatherLabels, WEATHERS } from '@/lib/clouds/schemas';
import { journalSearchParams } from './search-params';

const options = [null, ...WEATHERS];

const weatherIcons: Record<Weather, LucideIcon> = {
    sunny: SunIcon,
    rainy: CloudRainIcon,
    stormy: CloudLightningIcon,
    snowy: SnowflakeIcon,
    foggy: CloudFogIcon,
    windy: WindIcon,
};

export function WeatherFilter() {
    const [isPending, startTransition] = useTransition();
    const [{ pogoda }, setSearchParams] = useQueryStates(journalSearchParams, {
        shallow: false,
        startTransition,
    });

    function toggleWeather(weather: Weather | null) {
        setSearchParams(({ pogoda: current }) => {
            if (weather === null) return { pogoda: null };

            return {
                pogoda: current.includes(weather)
                    ? current.filter((value) => value !== weather)
                    : [...current, weather],
            };
        });
    }

    return (
        <fieldset className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:flex lg:flex-wrap">
            <legend className="mb-2 font-bold">Pogoda</legend>
            {options.map((weather) => {
                const selected =
                    weather === null
                        ? pogoda.length === 0
                        : pogoda.includes(weather);
                const Icon =
                    weather === null ? CloudIcon : weatherIcons[weather];

                return (
                    <Button
                        key={weather ?? 'all'}
                        type="button"
                        size="sm"
                        variant={selected ? 'primary' : 'outline'}
                        className="border-2 aria-pressed:border-primary aria-pressed:hover:border-primary-hover"
                        aria-pressed={selected}
                        onClick={() => toggleWeather(weather)}
                    >
                        {selected ? (
                            <CheckIcon aria-hidden />
                        ) : (
                            <Icon aria-hidden />
                        )}
                        {weather === null
                            ? 'Wszystkie'
                            : weatherLabels[weather]}
                    </Button>
                );
            })}
            <output className="self-center text-center text-sm text-on-surface-variant">
                {isPending ? 'Filtrowanie…' : ''}
            </output>
        </fieldset>
    );
}
