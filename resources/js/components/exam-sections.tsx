import type { ReactNode } from 'react';

import { EmptyState } from '@/components/empty-state';
import { SectionHeader } from '@/components/section-header';
import type { Exam, Option } from '@/types/models';

type ExamSectionsProps<T> = {
    exams: Option[];
    items: T[];
    /** Shown instead of the sections when there are no items. */
    empty: string;
    children: (items: T[]) => ReactNode;
};

/** Mid Term and Final items apart from each other; an exam without items is left out. */
export function ExamSections<T extends { exam: Exam }>({ exams, items, empty, children }: ExamSectionsProps<T>) {
    if (items.length === 0) {
        return <EmptyState>{empty}</EmptyState>;
    }

    return (
        <div className="flex flex-col gap-8">
            {exams.map(exam => {
                const own = items.filter(item => item.exam === exam.value);

                return (
                    own.length > 0 && (
                        <section key={exam.value} className="flex flex-col gap-4">
                            <SectionHeader title={exam.label} />
                            {children(own)}
                        </section>
                    )
                );
            })}
        </div>
    );
}
