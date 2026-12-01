import { Head, Link } from '@inertiajs/react';
import { Button } from '@rax-ds/ui';

import { AssignmentCards } from '@/components/assignments/assignment-cards';
import { StatTiles } from '@/components/dashboard/stat-tiles';
import { SubjectSection } from '@/components/dashboard/subject-section';
import { SubjectIcon, TaskIcon, UploadIcon } from '@/components/icons';
import { SectionHeader } from '@/components/section-header';
import { index as assignments } from '@/routes/teacher/assignments';
import { show } from '@/routes/teacher/subjects';
import type { Assignment, Subject } from '@/types/models';

type TeacherDashboardProps = {
    stats: { subjects: number; assignments_to_mark: number; submissions_to_mark: number };
    toGrade: Assignment[];
    subjects: Subject[];
};

export default function TeacherDashboard({ stats, toGrade, subjects }: TeacherDashboardProps) {
    return (
        <>
            <Head title="Dashboard" />
            <StatTiles
                stats={[
                    {
                        label: 'Your total subjects',
                        value: stats.subjects,
                        icon: <SubjectIcon />,
                        tone: 'info',
                    },
                    {
                        label: 'Assignments waiting for marks',
                        value: stats.assignments_to_mark,
                        icon: <TaskIcon />,
                        tone: 'destructive',
                    },
                    {
                        label: 'Student submissions to mark',
                        value: stats.submissions_to_mark,
                        icon: <UploadIcon />,
                        tone: 'info',
                    },
                ]}
            />
            {toGrade.length > 0 && (
                <section className="flex flex-col gap-4">
                    <SectionHeader
                        title="Assignments waiting for your marks"
                        action={
                            stats.assignments_to_mark > toGrade.length && (
                                <Button asChild variant="surface" size="sm">
                                    <Link href={assignments.url({ query: { tab: 'to-mark' } })}>
                                        See all ({stats.assignments_to_mark})
                                    </Link>
                                </Button>
                            )
                        }
                    />
                    <AssignmentCards assignments={toGrade} />
                </section>
            )}
            <SubjectSection
                title="All subjects"
                subjects={subjects}
                showUrl={id => show.url(id)}
                empty="You have no active subjects. Create your first subject."
            />
        </>
    );
}
