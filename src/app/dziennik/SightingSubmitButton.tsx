'use client';

import { type Control, useFormState } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import type { SightingFormValues } from '@/lib/sightings/schemas';

export function SightingSubmitButton({
    control,
}: {
    control: Control<SightingFormValues>;
}) {
    const { isSubmitting } = useFormState({ control });

    return (
        <Button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="h-auto min-h-10 max-w-full whitespace-normal"
        >
            {isSubmitting ? 'Zapisywanie…' : 'Zapisz obserwację'}
        </Button>
    );
}
