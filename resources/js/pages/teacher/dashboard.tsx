import { AssignmentCards } from '@/components/assignments/assignment-cards';
import { StatCards } from '@/components/dashboard/stat-cards';
import { PageHeader } from '@/components/page-header';
import { SectionHeader } from '@/components/section-header';
import { index as subjects } from '@/routes/teacher/subjects';
import type { Assignment } from '@/types/models';

type TeacherDashboardProps = {
    stats: { subjects: number; open_assignments: number; ungraded_submissions: number };
    toGrade: Assignment[];
};

export default function TeacherDashboard({ stats, toGrade }: TeacherDashboardProps) {
    return (
        <>
            <PageHeader title="Dashboard" />
            <StatCards
                stats={[
                    { label: 'Active subjects', value: stats.subjects, href: subjects.url() },
                    { label: 'Open assignments', value: stats.open_assignments, tone: 'secondary' },
                    { label: 'Submissions to grade', value: stats.ungraded_submissions, tone: 'primary' },
                ]}
            />
            <section className="flex flex-col gap-4">
                <SectionHeader title="Waiting for grading" />
                <AssignmentCards assignments={toGrade} empty="Every submission is graded." />
            </section>
        </>
    );
}
