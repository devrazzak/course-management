import { Link } from '@inertiajs/react';
import { Alert, AlertTitle, Button } from '@rax-ds/ui';

import { PageHeader } from '@/components/page-header';
import { ArchiveButton } from '@/components/subjects/archive-button';
import { edit, index } from '@/routes/teacher/subjects';
import type { Subject } from '@/types/models';

export default function SubjectsShow({ subject }: { subject: Subject }) {
    return (
        <>
            <PageHeader
                title={`${subject.code}: ${subject.title}`}
                description={`${subject.batch_name} · ${subject.semester}`}
                parents={[{ label: 'Subjects', href: index.url() }]}
                actions={
                    <>
                        <ArchiveButton subject={subject} />
                        <Button asChild variant="surface" size="sm">
                            <Link href={edit(subject.id)}>Edit subject</Link>
                        </Button>
                    </>
                }
            />
            {subject.is_archived && (
                <Alert variant="warning-subtle">
                    <AlertTitle>This subject is archived. Students do not see it.</AlertTitle>
                </Alert>
            )}
        </>
    );
}
