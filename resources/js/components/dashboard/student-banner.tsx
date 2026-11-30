import { Head } from '@inertiajs/react';
import { Avatar, AvatarFallback, Card, cn } from '@rax-ds/ui';

import { codeNumber } from '@/lib/code-number';
import { initials } from '@/lib/initials';
import type { StudentProfile } from '@/types/models';

export function StudentBanner({ student }: { student: StudentProfile }) {
    const batchNumber = codeNumber(student.batch_name);

    return (
        <Card className="gap-0 py-0">
            <Head title="Dashboard" />
            <div className="relative h-24 overflow-hidden bg-secondary text-secondary-foreground">
                <span
                    aria-hidden="true"
                    className="absolute -top-4 right-5 text-[9rem] leading-none font-semibold text-white/10 tabular-nums"
                >
                    {batchNumber}
                </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-4 px-6 pb-6">
                <Avatar aria-hidden="true" className="-mt-11 size-26 border-4 border-card after:hidden">
                    <AvatarFallback className="bg-primary text-4xl font-semibold text-primary-foreground">
                        {initials(student.name)}
                    </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1 basis-48 sm:pt-4">
                    <h1 className="text-2xl font-semibold sm:text-3xl">{student.name}</h1>
                    {student.email && <p className="truncate text-muted-foreground">{student.email}</p>}
                </div>
                <dl className="flex gap-3 sm:pt-4">
                    <InfoBox
                        label="University ID"
                        value={student.university_id}
                        className="bg-info-subtle text-info-subtle-foreground"
                    />
                    <InfoBox
                        label="Batch"
                        value={batchNumber}
                        className="bg-destructive-subtle text-destructive-subtle-foreground"
                    />
                </dl>
            </div>
        </Card>
    );
}

function InfoBox({ label, value, className }: { label: string; value: string; className: string }) {
    return (
        <div className={cn('rounded-lg px-5 py-2', className)}>
            <dt className="text-sm">{label}</dt>
            <dd className="text-lg font-semibold tabular-nums">{value}</dd>
        </div>
    );
}
