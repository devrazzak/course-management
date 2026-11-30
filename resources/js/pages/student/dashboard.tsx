import { StudentAssignmentCards } from '@/components/assignments/student-assignment-cards';
import { DashboardBanner } from '@/components/dashboard/dashboard-banner';
import { SubjectSection } from '@/components/dashboard/subject-section';
import { SectionHeader } from '@/components/section-header';
import { MarkCards } from '@/components/submissions/mark-cards';
import { plural } from '@/lib/plural';
import { index, show } from '@/routes/student/subjects';
import type { GradedSubmission, StudentAssignment, Subject } from '@/types/models';

type StudentDashboardProps = {
    stats: { subjects: number; pending_assignments: number; graded_submissions: number };
    pending: StudentAssignment[];
    recentMarks: GradedSubmission[];
    subjects: Subject[];
};

export default function StudentDashboard({ stats, pending, recentMarks, subjects }: StudentDashboardProps) {
    const { pending_assignments: pendingCount } = stats;

    return (
        <>
            <DashboardBanner
                headline={
                    pendingCount > 0 ? `${plural(pendingCount, 'assignment')} to submit` : 'Nothing to submit right now'
                }
                stats={[
                    { label: 'Subjects', value: stats.subjects, href: index.url() },
                    { label: 'Pending', value: pendingCount },
                    { label: 'Graded', value: stats.graded_submissions },
                ]}
            />
            {pending.length > 0 && (
                <section className="flex flex-col gap-4">
                    <SectionHeader title="Pending assignments" />
                    <StudentAssignmentCards assignments={pending} empty="" />
                </section>
            )}
            <SubjectSection
                subjects={subjects}
                indexUrl={index.url()}
                showUrl={id => show.url(id)}
                empty="Your batch has no subjects yet."
            />
            <section className="flex flex-col gap-4">
                <SectionHeader title="Recent marks" />
                <MarkCards submissions={recentMarks} />
            </section>
        </>
    );
}
