import { Link } from '@inertiajs/react';
import { Button } from '@rax-ds/ui';

import { SectionHeader } from '@/components/section-header';
import { SubjectGrid } from '@/components/subjects/subject-grid';
import type { Subject } from '@/types/models';

type SubjectSectionProps = {
    subjects: Subject[];
    indexUrl: string;
    showUrl: (subjectId: number) => string;
    empty: string;
};

export function SubjectSection({ subjects, indexUrl, showUrl, empty }: SubjectSectionProps) {
    return (
        <section className="flex flex-col gap-4">
            <SectionHeader
                title="Your subjects"
                action={
                    <Button asChild variant="surface" size="xs">
                        <Link href={indexUrl}>All subjects</Link>
                    </Button>
                }
            />
            <SubjectGrid subjects={subjects} showUrl={showUrl} showSemester empty={empty} />
        </section>
    );
}
