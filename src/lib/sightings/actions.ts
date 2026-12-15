'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { api, ApiError } from '@/lib/api';
import { getRole } from '@/lib/session/role';
import {
    createSightingFormSchema,
    formErrorMessages,
    lengthErrorMessages,
    type Sighting,
    sightingFormFields,
    type SightingFormValues,
    sightingSaveError,
    sightingSchema,
    sightingValidationErrorSchema,
} from './schemas';
import { getToday } from './today';

type FieldErrors = Partial<Record<keyof SightingFormValues, string>>;
type ActionResult =
    | { ok: true }
    | { ok: false; fieldErrors?: FieldErrors; message?: string };

function getApiFieldErrors(body: unknown) {
    const result = sightingValidationErrorSchema.safeParse(body);
    if (!result.success) return null;

    const errors: FieldErrors = {};
    for (const issue of result.data.detail) {
        if (issue.source !== 'body') return null;
        const { field, type } = issue;
        if (type === 'string_too_long') {
            if (field !== 'place' && field !== 'note') return null;
            errors[field] = lengthErrorMessages[field];
        } else {
            errors[field] = formErrorMessages[type];
        }
    }
    return errors;
}

export async function addSighting(
    values: SightingFormValues,
): Promise<ActionResult> {
    if ((await getRole()) !== 'observer') {
        return {
            ok: false,
            message: 'Tylko Obserwator może dodawać obserwacje.',
        };
    }

    const result = createSightingFormSchema(getToday()).safeParse(values);
    if (!result.success) {
        const errors = z.flattenError(result.error);
        if (errors.formErrors.length) {
            return { ok: false, message: 'Sprawdź dane obserwacji.' };
        }
        const fieldErrors: FieldErrors = {};
        for (const field of sightingFormFields) {
            const message = errors.fieldErrors[field]?.[0];
            if (message) fieldErrors[field] = message;
        }
        return { ok: false, fieldErrors };
    }

    const { cloudId, spottedOn, place, note } = result.data;
    let sighting: Sighting;
    try {
        const body = await api.post('/sightings', {
            cloud_id: cloudId,
            spotted_on: spottedOn,
            place,
            note,
        });
        sighting = sightingSchema.parse(body);
    } catch (error) {
        if (error instanceof ApiError && error.status === 422) {
            const fieldErrors = getApiFieldErrors(error.body);
            if (fieldErrors) return { ok: false, fieldErrors };
        }
        return { ok: false, message: sightingSaveError };
    }

    revalidatePath('/dziennik');
    revalidatePath(`/kolekcja/${encodeURIComponent(sighting.cloud.id)}`);
    return { ok: true };
}
