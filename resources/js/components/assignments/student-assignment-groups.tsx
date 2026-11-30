import { Heading } from '@rax-ds/ui';

import { StudentAssignmentCards } from '@/components/assignments/student-assignment-cards';
import { isToSubmit } from '@/lib/assignment';
import { plural } from '@/lib/plural';
import type { StudentAssignment } from '@/types/models';

/** What is still to submit first, then the rest; a group without assignments is left out. */
export function StudentAssignmentGroups({ assignments }: { assignments: StudentAssignment[] }) {
    const toSubmit = assignments.filter(isToSubmit);
    const others = assignments.filter(assignment => !isToSubmit(assignment));

    return (
        <>
            <Group title={`${plural(toSubmit.length, 'assignment')} to submit`} assignments={toSubmit} />
            <Group title={othersTitle(others)} assignments={others} />
        </>
    );
}

function Group({ title, assignments }: { title: string; assignments: StudentAssignment[] }) {
    if (assignments.length === 0) {
        return null;
    }

    return (
        <div className="flex flex-col gap-3">
            <Heading as="h3" size="sm" color="muted">
                {title}
            </Heading>
            <StudentAssignmentCards assignments={assignments} />
        </div>
    );
}

function othersTitle(assignments: StudentAssignment[]) {
    const closedCount = assignments.filter(({ status }) => status === 'pending').length;

    if (closedCount === 0) {
        return 'Submitted';
    }

    return closedCount === assignments.length ? 'Closed' : 'Submitted and closed';
}
