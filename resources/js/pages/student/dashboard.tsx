import { Head, Link } from '@inertiajs/react';
import { Button } from '@rax-ds/ui';

import { StudentAssignmentCards } from '@/components/assignments/student-assignment-cards';
import { StatTiles } from '@/components/dashboard/stat-tiles';
import { SubjectSection } from '@/components/dashboard/subject-section';
import { SubjectIcon, TaskIcon, UploadIcon } from '@/components/icons';
import { SectionHeader } from '@/components/section-header';
import { RecentSubmissionCards } from '@/components/submissions/recent-submission-cards';
import { index as assignments } from '@/routes/student/assignments';
import { index, show } from '@/routes/student/subjects';
import type { RecentSubmission, StudentAssignment, Subject } from '@/types/models';

type StudentDashboardProps = {
    stats: { to_submit: number; submitted: number; subjects: number };
    pending: StudentAssignment[];
    recentSubmissions: RecentSubmission[];
    subjects: Subject[];
};

export default function StudentDashboard({ stats, pending, recentSubmissions, subjects }: StudentDashboardProps) {
    return (
        <>
            <Head title="Dashboard" />
            <StatTiles
                stats={[
                    {
                        label: 'Assignments you need to submit',
                        value: stats.to_submit,
                        icon: <TaskIcon />,
                        tone: 'destructive',
                    },
                    {
                        label: 'Assignments you have submitted',
                        value: stats.submitted,
                        icon: <UploadIcon />,
                        tone: 'info',
                    },
                    {
                        label: 'Your subjects this semester',
                        value: stats.subjects,
                        icon: <SubjectIcon />,
                        tone: 'info',
                    },
                ]}
            />
            {pending.length > 0 && (
                <section className="flex flex-col gap-4">
                    <SectionHeader
                        title="Assignments you need to submit"
                        action={
                            stats.to_submit > pending.length && (
                                <Button asChild variant="surface" size="sm">
                                    <Link href={assignments.url()}>See all ({stats.to_submit})</Link>
                                </Button>
                            )
                        }
                    />
                    <StudentAssignmentCards assignments={pending} />
                </section>
            )}
            <SubjectSection
                title="Your subjects"
                subjects={subjects}
                indexUrl={index.url()}
                showUrl={id => show.url(id)}
                empty="Your batch has no subjects yet."
            />
            <section className="flex flex-col gap-4">
                <SectionHeader title="Recently Submitted Assignments" />
                <RecentSubmissionCards submissions={recentSubmissions} />
            </section>
        </>
    );
}
