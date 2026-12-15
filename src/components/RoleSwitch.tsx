'use client';

import { LoaderCircleIcon } from 'lucide-react';
import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import type { Role } from '@/lib/session/role';
import { cn } from '@/lib/utils';

export function RoleSwitch({
    currentRole,
    options,
}: {
    currentRole: Role;
    options: { role: Role; label: string }[];
}) {
    const { pending, data } = useFormStatus();
    const pendingRole = pending ? data.get('role') : null;

    return (
        <fieldset className="relative flex items-center gap-1 rounded-full border-2 border-outline-variant bg-surface-container p-1">
            <legend className="sr-only">Rola</legend>
            {options.map(({ role, label }) => (
                <Button
                    key={role}
                    name="role"
                    value={role}
                    size="sm"
                    className="relative max-md:px-2"
                    variant={role === currentRole ? 'primary' : 'ghost'}
                    aria-pressed={role === currentRole}
                    aria-busy={role === pendingRole}
                >
                    {/* Keeps its width and accessible name under the spinner. */}
                    <span className={cn(role === pendingRole && 'opacity-0')}>
                        {label}
                    </span>
                    {role === pendingRole && (
                        <LoaderCircleIcon
                            aria-hidden
                            className="absolute motion-safe:animate-spin"
                        />
                    )}
                </Button>
            ))}
            <output className="sr-only">
                {pending ? 'Zmienianie roli…' : ''}
            </output>
        </fieldset>
    );
}
