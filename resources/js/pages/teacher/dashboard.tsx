import { AssignmentCards } from '@/components/assignments/assignment-cards';
import { ProfileBanner } from '@/components/dashboard/profile-banner';
import { SubjectSection } from '@/components/dashboard/subject-section';
import { SectionHeader } from '@/components/section-header';
import { codeNumber } from '@/lib/code-number';
import { index, show } from '@/routes/teacher/subjects';
import type { Assignment, Subject, TeacherProfile } from '@/types/models';

type TeacherDashboardProps = {
    teacher: TeacherProfile;
    toGrade: Assignment[];
    subjects: Subject[];
};

export default function TeacherDashboard({ teacher, toGrade, subjects }: TeacherDashboardProps) {
    return (
        <>
            <ProfileBanner
                name={teacher.name}
                detail={`${teacher.designation} · ${teacher.email}`}
                mark={codeNumber(teacher.university_id)}
                info={[{ label: 'Teacher ID', value: teacher.university_id }]}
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
