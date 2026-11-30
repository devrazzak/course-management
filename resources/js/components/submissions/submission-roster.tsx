import { useState } from 'react';

import { CardList } from '@/components/card-list';
import { FilterSelect } from '@/components/form/filter-select';
import { SectionHeader } from '@/components/section-header';
import { SubmissionCard } from '@/components/submissions/submission-card';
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
            <CardList items={rows} empty="No students to show.">
                {entry => <SubmissionCard entry={entry} totalMarks={totalMarks} />}
            </CardList>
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
