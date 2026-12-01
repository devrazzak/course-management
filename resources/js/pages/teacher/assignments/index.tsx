import { AssignmentCards } from '@/components/assignments/assignment-cards';
import { PageHeader } from '@/components/page-header';
import { PageTabs } from '@/components/page-tabs';
import { Pagination } from '@/components/pagination';
import { SemesterSelect } from '@/components/subjects/semester-select';
import { index } from '@/routes/teacher/assignments';
import type { Assignment, Option, Paginated } from '@/types/models';

type AssignmentsIndexProps = {
    semesters: Option[];
    semester: string | null;
    assignments: Paginated<Assignment>;
    closed: Paginated<Assignment>;
    toMark: Paginated<Assignment>;
};

export default function AssignmentsIndex({ semesters, semester, assignments, closed, toMark }: AssignmentsIndexProps) {
    return (
        <>
            <PageHeader title="Assignments" description="The assignments of every subject you teach." />
            <PageTabs
                defaultValue="all"
                tabs={[
                    {
                        value: 'all',
                        label: `All (${assignments.meta.total})`,
                        action: <SemesterSelect semesters={semesters} semester={semester} indexUrl={index.url} />,
                        content: (
                            <>
                                <AssignmentCards
                                    assignments={assignments.data}
                                    empty="No assignments in this semester yet."
                                />
                                <Pagination links={assignments.links} meta={assignments.meta} />
                            </>
                        ),
                    },
                    {
                        value: 'to-mark',
                        label: `Waiting for marks (${toMark.meta.total})`,
                        content: (
                            <>
                                <AssignmentCards assignments={toMark.data} empty="Every submission has its marks." />
                                <Pagination links={toMark.links} meta={toMark.meta} />
                            </>
                        ),
                    },
                    {
                        value: 'closed',
                        label: `Closed (${closed.meta.total})`,
                        action: (
                            <SemesterSelect
                                semesters={semesters}
                                semester={semester}
                                indexUrl={({ query }) => index.url({ query: { ...query, tab: 'closed' } })}
                            />
                        ),
                        content: (
                            <>
                                <AssignmentCards
                                    assignments={closed.data}
                                    empty="No closed assignments in this semester."
                                />
                                <Pagination links={closed.links} meta={closed.meta} />
                            </>
                        ),
                    },
                ]}
            />
        </>
    );
}
