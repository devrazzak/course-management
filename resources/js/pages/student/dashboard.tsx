import { StudentAssignmentCards } from '@/components/assignments/student-assignment-cards';
import { StudentBanner } from '@/components/dashboard/student-banner';
import { SubjectSection } from '@/components/dashboard/subject-section';
import { SectionHeader } from '@/components/section-header';
import { MarkCards } from '@/components/submissions/mark-cards';
import { index, show } from '@/routes/student/subjects';
import type { GradedSubmission, StudentAssignment, StudentProfile, Subject } from '@/types/models';

type StudentDashboardProps = {
    student: StudentProfile;
    pending: StudentAssignment[];
    recentMarks: GradedSubmission[];
    subjects: Subject[];
};

export default function StudentDashboard({ student, pending, recentMarks, subjects }: StudentDashboardProps) {
    return (
        <>
            <StudentBanner student={student} />
            {pending.length > 0 && (
                <section className="flex flex-col gap-4">
                    <SectionHeader title="Assignments to submit" />
                    <StudentAssignmentCards assignments={pending} />
                </section>
            )}
            <SubjectSection
                subjects={subjects}
                indexUrl={index.url()}
                showUrl={id => show.url(id)}
                empty="Your batch has no subjects yet."
            />
            <section className="flex flex-col gap-4">
                <SectionHeader title="Recently Submitted Assignments" />
                <MarkCards submissions={recentMarks} />
            </section>
        </>
    );
}
