import { Button } from '@rax-ds/ui';
import { useState } from 'react';

import { RejectTeacherDialog } from '@/components/admin/reject-teacher-dialog';
import { ConfirmDialog, type Confirmation } from '@/components/confirm-dialog';
import { PersonLine } from '@/components/person-line';
import { approve } from '@/routes/admin/users';
import type { User } from '@/types/models';

export function PendingTeacherList({ teachers }: { teachers: User[] }) {
    return (
        <ul className="divide-y divide-border border-t border-border">
            {teachers.map(teacher => (
                <PendingTeacher key={teacher.id} teacher={teacher} />
            ))}
        </ul>
    );
}

function PendingTeacher({ teacher }: { teacher: User }) {
    const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
    const [rejecting, setRejecting] = useState(false);

    return (
        <li className="flex flex-wrap items-center justify-between gap-3 py-3 last:pb-0">
            <PersonLine
                name={teacher.name}
                avatarUrl={teacher.avatar_url}
                detail={`${teacher.designation} · ${teacher.university_id} · ${teacher.email}`}
            />
            {teacher.can.review && (
                <div className="flex gap-2">
                    <Button variant="surface" size="xs" onClick={() => setRejecting(true)}>
                        Reject
                    </Button>
                    <Button
                        size="xs"
                        onClick={() =>
                            setConfirmation({
                                title: `Approve ${teacher.name}?`,
                                description: 'The teacher will be able to log in.',
                                confirmLabel: 'Approve',
                                action: approve(teacher.id),
                            })
                        }
                    >
                        Approve
                    </Button>
                </div>
            )}

            <ConfirmDialog confirmation={confirmation} onClose={() => setConfirmation(null)} />
            <RejectTeacherDialog teacher={teacher} open={rejecting} onClose={() => setRejecting(false)} />
        </li>
    );
}
