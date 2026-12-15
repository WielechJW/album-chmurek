'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { PlusIcon } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import {
    createSightingFormSchema,
    type SightingFormValues,
} from '@/lib/sightings/schemas';
import { SightingForm, type SightingFormOptions } from './SightingForm';

export function AddSightingDialog({ clouds, today }: SightingFormOptions) {
    const [status, setStatus] = useState<'closed' | 'open' | 'saved'>('closed');
    const form = useForm<SightingFormValues>({
        resolver: zodResolver(createSightingFormSchema(today)),
        values: { cloudId: '', spottedOn: today, place: '', note: '' },
    });
    const { isSubmitting } = form.formState;

    function closeDialog(nextStatus: 'closed' | 'saved') {
        setStatus(nextStatus);
        form.reset();
    }

    function changeOpen(open: boolean) {
        if (isSubmitting) return;
        if (open) setStatus('open');
        else closeDialog('closed');
    }

    return (
        <div className="flex flex-col items-start gap-1 md:items-end">
            <Dialog open={status === 'open'} onOpenChange={changeOpen}>
                <DialogTrigger asChild>
                    <Button
                        type="button"
                        className="h-auto min-h-10 max-w-full whitespace-normal"
                    >
                        <PlusIcon aria-hidden />
                        Dodaj obserwację
                    </Button>
                </DialogTrigger>
                <DialogContent
                    className="scroll-pb-24 max-md:px-4"
                    closeDisabled={isSubmitting}
                >
                    <DialogTitle>Dodaj obserwację</DialogTitle>
                    <DialogDescription>
                        Wybierz chmurkę i zapisz, kiedy i gdzie udało Ci się ją
                        wypatrzyć.
                    </DialogDescription>
                    <SightingForm
                        form={form}
                        clouds={clouds}
                        today={today}
                        onSuccess={() => closeDialog('saved')}
                    />
                </DialogContent>
            </Dialog>
            <output className="text-sm text-on-surface-variant empty:sr-only">
                {status === 'saved' ? 'Obserwacja zapisana.' : ''}
            </output>
        </div>
    );
}
