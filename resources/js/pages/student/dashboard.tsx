import { StudentAssignmentCards } from '@/components/assignments/student-assignment-cards';
import { ProfileBanner } from '@/components/dashboard/profile-banner';
import { SubjectSection } from '@/components/dashboard/subject-section';
import { SectionHeader } from '@/components/section-header';
import { RecentSubmissionCards } from '@/components/submissions/recent-submission-cards';
import { codeNumber } from '@/lib/code-number';
import { index, show } from '@/routes/student/subjects';
import type { RecentSubmission, StudentAssignment, StudentProfile, Subject } from '@/types/models';

type StudentDashboardProps = {
    student: StudentProfile;
    pending: StudentAssignment[];
    recentSubmissions: RecentSubmission[];
    subjects: Subject[];
};

export default function StudentDashboard({ student, pending, recentSubmissions, subjects }: StudentDashboardProps) {
    const batchNumber = codeNumber(student.batch_name);

    return (
        <>
            <ProfileBanner
                name={student.name}
                detail={student.email}
                mark={batchNumber}
                info={[
                    { label: 'Student ID', value: student.university_id },
                    { label: 'Batch', value: batchNumber },
                ]}
            />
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
                <RecentSubmissionCards submissions={recentSubmissions} />
            </section>
        </>
    );
}
