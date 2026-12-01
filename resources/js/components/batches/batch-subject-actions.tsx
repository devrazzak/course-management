import { Link } from '@inertiajs/react';
import { Button } from '@rax-ds/ui';

import { FormDialog } from '@/components/form/form-dialog';
import { SemesterSelect } from '@/components/subjects/semester-select';
import { CreateSubjectForm } from '@/components/subjects/subject-form';
import type { Batch, Option } from '@/types/models';

type BatchSubjectActionsProps = {
    batch: Batch;
    semesters: Option[];
    semester: string | null;
    /** The batch page itself, which differs for the admin and a teacher. */
    pageUrl: (options: { query: { semester: string; tab: string } }) => string;
    archivedUrl: string;
    /** Set for the admin, who chooses who teaches a new subject. */
    teachers?: Option[];
    terms: Option[];
};

/** What staff can do on the subjects tab of a batch. */
export function BatchSubjectActions(props: BatchSubjectActionsProps) {
    const { batch, semesters, semester, pageUrl, archivedUrl, teachers, terms } = props;

    return (
        <div className="flex flex-wrap gap-2">
            <SemesterSelect
                semesters={semesters}
                semester={semester}
                indexUrl={({ query }) => pageUrl({ query: { ...query, tab: 'subjects' } })}
            />
            <Button asChild variant="surface" size="sm">
                <Link href={archivedUrl}>Archived</Link>
            </Button>
            <FormDialog
                title="Create subject"
                description={`Every student of ${batch.name} will see the subject.`}
                trigger={<Button size="sm">Create subject</Button>}
            >
                <CreateSubjectForm batchId={batch.id} teachers={teachers} terms={terms} />
            </FormDialog>
        </div>
    );
}
