import { StudentAssignmentCards } from '@/components/assignments/student-assignment-cards';
import { StatCards } from '@/components/dashboard/stat-cards';
import { PageHeader } from '@/components/page-header';
import { SectionHeader } from '@/components/section-header';
import { MarkCards } from '@/components/submissions/mark-cards';
import { index as subjects } from '@/routes/student/subjects';
import type { GradedSubmission, StudentAssignment } from '@/types/models';

type StudentDashboardProps = {
    stats: { subjects: number; pending_assignments: number; graded_submissions: number };
    pending: StudentAssignment[];
    recentMarks: GradedSubmission[];
};

export default function StudentDashboard({ stats, pending, recentMarks }: StudentDashboardProps) {
    return (
        <>
            <PageHeader title="Dashboard" />
            <StatCards
                stats={[
                    { label: 'Subjects', value: stats.subjects, href: subjects.url() },
                    { label: 'Pending assignments', value: stats.pending_assignments, tone: 'primary' },
                    { label: 'Graded submissions', value: stats.graded_submissions, tone: 'secondary' },
                ]}
            />
            <section className="flex flex-col gap-4">
                <SectionHeader title="Pending assignments" />
                <StudentAssignmentCards assignments={pending} empty="Nothing to submit right now." />
            </section>
            <section className="flex flex-col gap-4">
                <SectionHeader title="Recent marks" />
                <MarkCards submissions={recentMarks} />
            </section>
        </>
    );
}
