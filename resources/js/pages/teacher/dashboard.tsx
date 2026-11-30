import { AssignmentCards } from '@/components/assignments/assignment-cards';
import { DashboardBanner } from '@/components/dashboard/dashboard-banner';
import { SubjectSection } from '@/components/dashboard/subject-section';
import { SectionHeader } from '@/components/section-header';
import { plural } from '@/lib/plural';
import { index, show } from '@/routes/teacher/subjects';
import type { Assignment, Subject } from '@/types/models';

type TeacherDashboardProps = {
    stats: { subjects: number; open_assignments: number; ungraded_submissions: number };
    toGrade: Assignment[];
    subjects: Subject[];
};

export default function TeacherDashboard({ stats, toGrade, subjects }: TeacherDashboardProps) {
    const { ungraded_submissions: ungraded } = stats;

    return (
        <>
            <DashboardBanner
                headline={
                    ungraded > 0
                        ? `You have ${plural(ungraded, 'submission')} to grade`
                        : 'You have no submissions to grade'
                }
                stats={[
                    { label: 'Your active subjects', value: stats.subjects, href: index.url() },
                    { label: 'Assignments open for submission', value: stats.open_assignments },
                    { label: 'Submissions to grade', value: ungraded },
                ]}
            />
            {toGrade.length > 0 && (
                <section className="flex flex-col gap-4">
                    <SectionHeader title="Assignments waiting for your marks" />
                    <AssignmentCards assignments={toGrade} />
                </section>
            )}
            <SubjectSection
                subjects={subjects}
                indexUrl={index.url()}
                showUrl={id => show.url(id)}
                empty="You have no active subjects. Create your first subject."
            />
        </>
    );
}
