'use client';

import { LoaderCircleIcon } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { type Control, useFormState } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import type { SightingFormValues } from '@/lib/sightings/schemas';

export function SightingSubmitButton({
    control,
}: {
    control: Control<SightingFormValues>;
}) {
    const { isSubmitting } = useFormState({ control });
    const button = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        // The disabled fields would drop the focus, so keep it here.
        if (isSubmitting) button.current?.focus();
    }, [isSubmitting]);

    return (
        <Button
            ref={button}
            type={isSubmitting ? 'button' : 'submit'}
            aria-disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="h-auto min-h-10 max-w-full whitespace-normal aria-disabled:cursor-wait"
        >
            {isSubmitting && (
                <LoaderCircleIcon
                    aria-hidden
                    className="motion-safe:animate-spin"
                />
            )}
            {isSubmitting ? 'Zapisywanie…' : 'Zapisz obserwację'}
        </Button>
    );
}
