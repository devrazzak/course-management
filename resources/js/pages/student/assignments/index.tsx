import { StudentAssignmentCards } from '@/components/assignments/student-assignment-cards';
import { StudentAssignmentGroups } from '@/components/assignments/student-assignment-groups';
import { PageHeader } from '@/components/page-header';
import { SemesterSelect } from '@/components/subjects/semester-select';
import { index } from '@/routes/student/assignments';
import type { Option, StudentAssignment } from '@/types/models';

type AssignmentsIndexProps = {
    semesters: Option[];
    semester: string | null;
    assignments: StudentAssignment[];
};

export default function AssignmentsIndex({ semesters, semester, assignments }: AssignmentsIndexProps) {
    return (
        <>
            <PageHeader
                title="Assignments"
                description="The assignments of every subject this semester, the earliest deadline first."
                actions={<SemesterSelect semesters={semesters} semester={semester} indexUrl={index.url} />}
            />
            {assignments.length === 0 ? (
                <StudentAssignmentCards assignments={[]} empty="No assignments in this semester yet." />
            ) : (
                <StudentAssignmentGroups assignments={assignments} />
            )}
        </>
    );
}
