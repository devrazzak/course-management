import { Card, CardContent } from '@rax-ds/ui';

import { UserRowActions } from '@/components/admin/user-row-actions';
import { CardList } from '@/components/card-list';
import { PersonLine } from '@/components/person-line';
import type { User } from '@/types/models';

export function PendingTeacherCards({ teachers }: { teachers: User[] }) {
    return (
        <CardList items={teachers} empty="No teacher is waiting for approval.">
            {teacher => (
                <Card className="h-full">
                    <CardContent className="flex items-center justify-between gap-3">
                        <PersonLine
                            name={teacher.name}
                            detail={
                                <>
                                    {teacher.designation} · {teacher.university_id}
                                    <br />
                                    {teacher.email}
                                </>
                            }
                        />
                        <UserRowActions user={teacher} batches={[]} />
                    </CardContent>
                </Card>
            )}
        </CardList>
    );
}
