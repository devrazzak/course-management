import { Link } from '@inertiajs/react';
import { Button } from '@rax-ds/ui';

import { SectionHeader } from '@/components/section-header';
import { SubjectGrid } from '@/components/subjects/subject-grid';
import type { Subject } from '@/types/models';

type SubjectSectionProps = {
    title: string;
    subjects: Subject[];
    /** Adds a link to the subject list when the section does not show every subject. */
    indexUrl?: string;
    showUrl: (subjectId: number) => string;
    empty: string;
};

export function SubjectSection({ title, subjects, indexUrl, showUrl, empty }: SubjectSectionProps) {
    return (
        <section className="flex flex-col gap-4">
            <SectionHeader
                title={title}
                action={
                    indexUrl && (
                        <Button asChild variant="surface" size="xs">
                            <Link href={indexUrl}>All subjects</Link>
                        </Button>
                    )
                }
            />
            <SubjectGrid subjects={subjects} showUrl={showUrl} showSemester empty={empty} />
        </section>
    );
}
