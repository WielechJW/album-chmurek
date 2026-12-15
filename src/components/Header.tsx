import Image from 'next/image';
import Link from 'next/link';
import { RoleSwitch } from '@/components/RoleSwitch';
import { Button } from '@/components/ui/button';
import { setRole } from '@/lib/session/actions';
import { getRole, roleLabels, roleSchema } from '@/lib/session/role';

export async function Header() {
    const currentRole = await getRole();

    return (
        <header className="border-b-2 border-outline-variant bg-surface-container">
            <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-2 px-4 py-3 md:gap-6 md:px-8">
                <Link
                    href="/kolekcja"
                    className="flex basis-full items-center gap-2 rounded-full text-lg font-bold md:basis-auto"
                >
                    <Image
                        src="/chmurki/chmurbert.svg"
                        alt=""
                        width={44}
                        height={47}
                    />
                    Album chmurek
                </Link>

                <nav aria-label="Główna" className="flex gap-1">
                    <Button
                        asChild
                        variant="ghost"
                        size="sm"
                        className="max-md:px-2"
                    >
                        <Link href="/kolekcja">Kolekcja</Link>
                    </Button>
                    <Button
                        asChild
                        variant="ghost"
                        size="sm"
                        className="max-md:px-2"
                    >
                        <Link href="/dziennik">Dziennik</Link>
                    </Button>
                </nav>

                <form action={setRole} className="ml-auto">
                    <RoleSwitch
                        currentRole={currentRole}
                        options={roleSchema.options.map((role) => ({
                            role,
                            label: roleLabels[role],
                        }))}
                    />
                </form>
            </div>
        </header>
    );
}
