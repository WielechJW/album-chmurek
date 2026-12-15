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
            <div role="alert">
                <h1 className="text-2xl font-bold">
                    Nie udało się wczytać dziennika
                </h1>
            </div>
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
