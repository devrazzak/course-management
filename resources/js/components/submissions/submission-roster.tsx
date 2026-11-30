import { Button } from '@rax-ds/ui';
import { useState } from 'react';

import { DataTable, type Column } from '@/components/data-table';
import { FilterSelect } from '@/components/form/filter-select';
import { SectionHeader } from '@/components/section-header';
import { GradeDialog } from '@/components/submissions/grade-dialog';
import { SubmissionStatusBadge } from '@/components/submissions/submission-status-badge';
import { formatDateTime } from '@/lib/date';
import { download } from '@/routes/teacher/submissions';
import type { Option, RosterEntry } from '@/types/models';

const filters: Option[] = [
    { value: 'submitted', label: 'Submitted' },
    { value: 'late', label: 'Late' },
    { value: 'missing', label: 'Missing' },
];

type SubmissionRosterProps = { roster: RosterEntry[]; totalMarks: number };

export function SubmissionRoster({ roster, totalMarks }: SubmissionRosterProps) {
    const [filter, setFilter] = useState<string>();
    const rows = roster.filter(entry => matches(entry, filter));
    const submittedCount = roster.filter(entry => matches(entry, 'submitted')).length;

    const columns: Column<RosterEntry>[] = [
        { header: 'University ID', cell: entry => entry.university_id },
        { header: 'Name', cell: entry => <span className="font-medium">{entry.name}</span> },
        { header: 'Status', cell: entry => <SubmissionStatusBadge status={entry.submission?.status ?? 'missing'} /> },
        { header: 'Submitted', cell: entry => <SubmittedAt entry={entry} /> },
        { header: 'Marks', cell: entry => `${entry.submission?.marks ?? '–'} / ${totalMarks}` },
        {
            header: 'Actions',
            align: 'right',
            cell: entry => <RosterActions entry={entry} totalMarks={totalMarks} />,
        },
    ];

    return (
        <section className="flex flex-col gap-4">
            <SectionHeader
                title={`Submissions (${submittedCount} of ${roster.length})`}
                action={
                    <FilterSelect
                        label="Submission status"
                        allLabel="All students"
                        options={filters}
                        value={filter}
                        onChange={setFilter}
                    />
                }
            />
            <DataTable columns={columns} rows={rows} rowKey={entry => entry.id} empty="No students to show." />
        </section>
    );
}

function matches({ submission }: RosterEntry, filter: string | undefined) {
    switch (filter) {
        case 'submitted':
            return submission !== null;
        case 'late':
            return submission?.is_late ?? false;
        case 'missing':
            return submission === null;
        default:
            return true;
    }
}

function SubmittedAt({ entry: { submission } }: { entry: RosterEntry }) {
    if (!submission) {
        return '–';
    }

    return `${formatDateTime(submission.submitted_at)}${submission.is_late ? ' (late)' : ''}`;
}

function RosterActions({ entry: { name, submission }, totalMarks }: { entry: RosterEntry; totalMarks: number }) {
    if (!submission) {
        return null;
    }

    return (
        <div className="flex justify-end gap-2">
            <Button asChild variant="surface" size="xs">
                <a href={download.url(submission.id)}>Download</a>
            </Button>
            <GradeDialog studentName={name} submission={submission} totalMarks={totalMarks} />
        </div>
    );
}
