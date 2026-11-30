import { PageHeader } from '@/components/page-header';
import { BatchReportCards } from '@/components/reports/batch-report-cards';
import { ReportActions } from '@/components/reports/report-actions';
import { exportMethod, index } from '@/routes/admin/reports';
import type { BatchSummary, Option } from '@/types/models';

type ReportsIndexProps = {
    semesters: Option[];
    semester: string | null;
    batches: BatchSummary[];
};

export default function ReportsIndex({ semesters, semester, batches }: ReportsIndexProps) {
    return (
        <>
            <PageHeader
                title="Reports"
                description="Activity of each batch in a semester, archived subjects included. Open a batch to see its subjects."
                actions={
                    <ReportActions
                        semesters={semesters}
                        semester={semester}
                        pageUrl={index.url}
                        exportUrl={exportMethod.url}
                    />
                }
            />
            <BatchReportCards batches={batches} semester={semester} />
        </>
    );
}
