import { Progress } from '@rax-ds/ui';

import { percent } from '@/lib/percent';

type MeterProps = { label: string; part: number; whole: number };

function Meter({ label, part, whole }: MeterProps) {
    return (
        <div className="flex flex-col gap-1.5">
            <p className="flex flex-wrap justify-between gap-x-3 text-sm text-muted-foreground">
                <span>{label}</span>
                {whole > 0 ? (
                    <span className="tabular-nums">
                        <span className="font-semibold text-foreground">
                            {part} / {whole}
                        </span>{' '}
                        · {percent(part, whole)}%
                    </span>
                ) : (
                    <span>No submissions yet</span>
                )}
            </p>
            <Progress
                className="[&>[data-slot=progress-indicator]]:bg-secondary"
                value={percent(part, whole)}
                aria-label={label}
            />
        </div>
    );
}

type ProgressMetersProps = { submissions: number; expected: number; graded: number };

/** How much of the expected work is in, and how much of that is marked. */
export function ProgressMeters({ submissions, expected, graded }: ProgressMetersProps) {
    return (
        <div className="flex flex-col gap-3">
            <Meter label="Submitted" part={submissions} whole={expected} />
            <Meter label="Marked" part={graded} whole={submissions} />
        </div>
    );
}
