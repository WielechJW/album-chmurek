'use client';

import Image from 'next/image';
import { useTransition } from 'react';
import { Button } from '@/components/ui/button';

export default function JournalError({ retry }: { retry: () => void }) {
    const [isPending, startTransition] = useTransition();

    return (
        <div className="flex flex-col items-center gap-4 py-16 text-center">
            <Image
                src="/chmurki/burzyslaw.svg"
                alt=""
                width={165}
                height={176}
            />
            <h1 className="text-2xl font-bold" aria-live="assertive">
                Nie udało się wczytać dziennika
            </h1>
            <Button
                type="button"
                disabled={isPending}
                onClick={() => startTransition(retry)}
            >
                {isPending ? 'Wczytywanie…' : 'Spróbuj ponownie'}
            </Button>
        </div>
    );
}
