import { z } from 'zod';
import { raritySchema, weatherSchema } from '@/lib/clouds/schemas';

const sightingCloudSchema = z
    .object({
        id: z.string(),
        name: z.string(),
        rarity: raritySchema,
        weather: weatherSchema,
        image_url: z.string(),
    })
    .transform(({ image_url, ...cloud }) => ({
        ...cloud,
        imageUrl: image_url,
    }));

export const sightingSchema = z
    .object({
        id: z.number().int(),
        cloud: sightingCloudSchema,
        spotted_on: z.iso.date(),
        place: z.string(),
        note: z.string().nullable(),
        created_at: z.iso.datetime(),
    })
    .transform(({ spotted_on, created_at, ...sighting }) => ({
        ...sighting,
        spottedOn: spotted_on,
        createdAt: created_at,
    }));
export type Sighting = z.infer<typeof sightingSchema>;

function requiredText(message: string) {
    return z.string(message).trim().min(1, message);
}

export function createSightingFormSchema(today: string) {
    return z.object({
        cloudId: requiredText('Wybierz chmurkę.'),
        spottedOn: z.iso
            .date({ error: 'Podaj poprawną datę obserwacji.', abort: true })
            .refine(
                (date) => date <= today,
                'Data obserwacji nie może być późniejsza niż dzisiaj.',
            ),
        place: requiredText('Podaj miejsce obserwacji.').max(
            80,
            'Miejsce może mieć najwyżej 80 znaków.',
        ),
        note: z
            .string('Podaj notatkę w formie tekstu.')
            .trim()
            .max(500, 'Notatka może mieć najwyżej 500 znaków.')
            .optional(),
    });
}
export type SightingFormValues = z.infer<
    ReturnType<typeof createSightingFormSchema>
>;

const bodyFields = ['cloud_id', 'spotted_on', 'place', 'note'] as const;
const fieldNames: Record<
    (typeof bodyFields)[number],
    keyof SightingFormValues
> = {
    cloud_id: 'cloudId',
    spotted_on: 'spottedOn',
    place: 'place',
    note: 'note',
};

const formErrorTypes = [
    'missing',
    'unknown_cloud',
    'date_parsing',
    'date_in_future',
    'string_too_long',
    'already_spotted',
] as const;

const formIssueSchema = z
    .object({
        type: z.enum(formErrorTypes),
        loc: z.tuple([z.literal('body'), z.enum(bodyFields)]),
        msg: z.string(),
    })
    .transform(({ type, loc: [source, field] }) => ({
        source,
        field: fieldNames[field],
        type,
    }));

const weatherIssueSchema = z
    .object({
        type: z.literal('enum'),
        loc: z.tuple([z.literal('query'), z.literal('weather')]),
        msg: z.string(),
    })
    .transform(({ type, loc: [source, field] }) => ({ source, field, type }));

export const sightingValidationErrorSchema = z.object({
    detail: z.array(z.union([formIssueSchema, weatherIssueSchema])).min(1),
});
export type SightingValidationError = z.infer<
    typeof sightingValidationErrorSchema
>;
