import { usePage } from '@inertiajs/react';

import type { ParentPage } from '@/components/page-breadcrumb';
import { show as adminBatch, index as adminBatches } from '@/routes/admin/batches';
import { index as teacherSubjects } from '@/routes/teacher/subjects';
import type { Subject } from '@/types/models';

/** The breadcrumb above a subject: the admin comes from the batch, a teacher from the subject list. */
export function useSubjectParents(subject: Subject): ParentPage[] {
    const { user } = usePage().props.auth;

    if (user?.role !== 'admin') {
        return [{ label: 'Subjects', href: teacherSubjects.url() }];
    }

    return [
        { label: 'Batches', href: adminBatches.url() },
        { label: subject.batch_name, href: adminBatch.url(subject.batch_id, { query: { tab: 'subjects' } }) },
    ];
}
