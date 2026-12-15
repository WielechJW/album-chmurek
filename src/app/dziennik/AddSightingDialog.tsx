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
    const [open, setOpen] = useState(false);
    const [saved, setSaved] = useState(false);
    const form = useForm<SightingFormValues>({
        resolver: zodResolver(createSightingFormSchema(today)),
    });
    const { isSubmitting } = form.formState;

    function changeOpen(nextOpen: boolean) {
        if (isSubmitting) return;
        if (nextOpen) {
            form.reset({ cloudId: '', spottedOn: today, place: '', note: '' });
            setSaved(false);
        }
        setOpen(nextOpen);
    }

    function onSuccess() {
        setOpen(false);
        setSaved(true);
    }

    return (
        <div className="flex flex-col items-start gap-1 md:items-end">
            <Dialog open={open} onOpenChange={changeOpen}>
                <DialogTrigger asChild>
                    <Button type="button">
                        <PlusIcon aria-hidden />
                        Dodaj obserwację
                    </Button>
                </DialogTrigger>
                <DialogContent closeDisabled={isSubmitting}>
                    <DialogTitle>Dodaj obserwację</DialogTitle>
                    <DialogDescription>
                        Wybierz chmurkę i zapisz, kiedy i gdzie udało Ci się ją
                        wypatrzyć.
                    </DialogDescription>
                    <SightingForm
                        form={form}
                        clouds={clouds}
                        today={today}
                        onSuccess={onSuccess}
                    />
                </DialogContent>
            </Dialog>
            <output className="text-sm text-on-surface-variant empty:sr-only">
                {saved ? 'Obserwacja zapisana.' : ''}
            </output>
        </div>
    );
}
