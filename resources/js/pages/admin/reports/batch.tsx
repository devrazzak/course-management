import { PageHeader } from '@/components/page-header';
import { ReportActions } from '@/components/reports/report-actions';
import { ReportTotalCards } from '@/components/reports/report-totals';
import { SubjectReportCards } from '@/components/reports/subject-report-cards';
import { index } from '@/routes/admin/reports';
import { exportMethod, show } from '@/routes/admin/reports/batches';
import type { Batch, Option, ReportTotals, SubjectReport } from '@/types/models';

type BatchReportProps = {
    batch: Batch;
    semesters: Option[];
    semester: string | null;
    totals: ReportTotals;
    subjects: SubjectReport[];
};

export default function BatchReport({ batch, semesters, semester, totals, subjects }: BatchReportProps) {
    return (
        <>
            <PageHeader
                title={batch.name}
                parents={[{ label: 'Reports', href: index.url(semester ? { query: { semester } } : undefined) }]}
                actions={
                    <ReportActions
                        semesters={semesters}
                        semester={semester}
                        pageUrl={options => show.url(batch.id, options)}
                        exportUrl={options => exportMethod.url(batch.id, options)}
                    />
                }
            />
            <ReportTotalCards totals={totals} />
            <SubjectReportCards subjects={subjects} />
        </>
    );
}
