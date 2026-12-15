import { useEffect } from 'react';
import type { UseFormReturn } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { DialogClose } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { Cloud } from '@/lib/clouds/schemas';
import { addSighting } from '@/lib/sightings/actions';
import {
    NOTE_LIMIT,
    PLACE_LIMIT,
    sightingFormFields,
    type SightingFormValues,
    sightingSaveError,
} from '@/lib/sightings/schemas';
import { SightingSubmitButton } from './SightingSubmitButton';

export type SightingFormOptions = {
    clouds: Pick<Cloud, 'id' | 'name'>[];
    today: string;
};

type FieldName = keyof SightingFormValues;

export function SightingForm({
    form,
    clouds,
    today,
    onSuccess,
}: SightingFormOptions & {
    form: UseFormReturn<SightingFormValues>;
    onSuccess: () => void;
}) {
    const {
        register,
        handleSubmit,
        setError,
        getFieldState,
        setFocus,
        formState: { errors, isSubmitting },
    } = form;

    useEffect(() => {
        if (isSubmitting) return;
        const firstError = sightingFormFields.find(
            (field) => getFieldState(field).error?.type === 'server',
        );
        if (firstError) setFocus(firstError);
    }, [isSubmitting, getFieldState, setFocus]);

    async function submit(values: SightingFormValues) {
        try {
            const result = await addSighting(values);
            if (result.ok) {
                onSuccess();
                return;
            }

            for (const field of sightingFormFields) {
                const message = result.fieldErrors?.[field];
                if (message) setError(field, { type: 'server', message });
            }
            if (result.message) setError('root', { message: result.message });
        } catch {
            setError('root', { message: sightingSaveError });
        }
    }

    function fieldProps(name: FieldName) {
        const hint =
            name === 'place' || name === 'note' ? `${name}-hint` : null;
        const error = errors[name] ? `${name}-error` : null;
        return {
            ...register(name, name === 'spottedOn' ? { deps: 'cloudId' } : {}),
            id: name,
            required: name !== 'note',
            'aria-invalid': Boolean(error),
            'aria-describedby':
                [hint, error].filter(Boolean).join(' ') || undefined,
        };
    }

    function fieldError(name: FieldName) {
        const message = errors[name]?.message;
        return message ? (
            <p id={`${name}-error`} role="alert" className="text-sm text-error">
                {message}
            </p>
        ) : null;
    }

    return (
        <form
            noValidate
            onSubmit={handleSubmit(submit)}
            className="flex flex-col gap-4"
        >
            <fieldset disabled={isSubmitting} className="grid min-w-0 gap-4">
                <div className="grid gap-4 md:grid-cols-2">
                    <div className="grid min-w-0 gap-1 self-start">
                        <Label htmlFor="cloudId">Chmurka</Label>
                        <Select {...fieldProps('cloudId')}>
                            <option value="">Wybierz chmurkę</option>
                            {clouds.map(({ id, name }) => (
                                <option key={id} value={id}>
                                    {name}
                                </option>
                            ))}
                        </Select>
                        {fieldError('cloudId')}
                    </div>
                    <div className="grid min-w-0 gap-1 self-start">
                        <Label htmlFor="spottedOn">Data obserwacji</Label>
                        <Input
                            {...fieldProps('spottedOn')}
                            type="date"
                            max={today}
                        />
                        {fieldError('spottedOn')}
                    </div>
                </div>

                <div className="grid gap-1">
                    <div className="flex flex-wrap items-center justify-between gap-x-2">
                        <Label htmlFor="place">Miejsce</Label>
                        <span
                            id="place-hint"
                            className="text-xs text-on-surface-variant"
                        >
                            Do {PLACE_LIMIT} znaków
                        </span>
                    </div>
                    <Input
                        {...fieldProps('place')}
                        placeholder="np. Park miejski"
                    />
                    {fieldError('place')}
                </div>

                <div className="grid gap-1">
                    <div className="flex flex-wrap items-center justify-between gap-x-2">
                        <Label htmlFor="note">Notatka (opcjonalna)</Label>
                        <span
                            id="note-hint"
                            className="text-xs text-on-surface-variant"
                        >
                            Do {NOTE_LIMIT} znaków
                        </span>
                    </div>
                    <Textarea {...fieldProps('note')} className="resize-y" />
                    {fieldError('note')}
                </div>

                {errors.root?.message && (
                    <p
                        role="alert"
                        className="rounded-2xl bg-error-container p-3 text-sm text-on-error-container"
                    >
                        {errors.root.message}
                    </p>
                )}
            </fieldset>

            <div className="flex flex-wrap justify-end gap-2">
                <output className="sr-only">
                    {isSubmitting ? 'Trwa zapisywanie obserwacji.' : ''}
                </output>
                <DialogClose asChild>
                    <Button
                        type="button"
                        variant="outline"
                        disabled={isSubmitting}
                    >
                        Anuluj
                    </Button>
                </DialogClose>
                <SightingSubmitButton control={form.control} />
            </div>
        </form>
    );
}
