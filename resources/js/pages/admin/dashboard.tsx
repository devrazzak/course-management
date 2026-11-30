import { UserRowActions } from '@/components/admin/user-row-actions';
import { StatCards } from '@/components/dashboard/stat-cards';
import { DataTable, type Column } from '@/components/data-table';
import { PageHeader } from '@/components/page-header';
import { SectionHeader } from '@/components/section-header';
import { index as batches } from '@/routes/admin/batches';
import { index as users } from '@/routes/admin/users';
import type { User } from '@/types/models';

type AdminDashboardProps = {
    stats: { pending_teachers: number; teachers: number; students: number; batches: number; subjects: number };
    pendingTeachers: User[];
};

const columns: Column<User>[] = [
    { header: 'Name', cell: user => <span className="font-medium">{user.name}</span> },
    { header: 'Email', cell: user => user.email ?? '–' },
    { header: 'University ID', cell: user => user.university_id },
    { header: 'Designation', cell: user => user.designation },
    { header: 'Actions', align: 'right', cell: user => <UserRowActions user={user} batches={[]} /> },
];

export default function AdminDashboard({ stats, pendingTeachers }: AdminDashboardProps) {
    return (
        <>
            <PageHeader title="Dashboard" />
            <StatCards
                stats={[
                    {
                        label: 'Pending teachers',
                        value: stats.pending_teachers,
                        href: users.url({ query: { status: 'pending' } }),
                    },
                    {
                        label: 'Active teachers',
                        value: stats.teachers,
                        href: users.url({ query: { role: 'teacher' } }),
                    },
                    {
                        label: 'Active students',
                        value: stats.students,
                        href: users.url({ query: { role: 'student' } }),
                    },
                    { label: 'Batches', value: stats.batches, href: batches.url() },
                    { label: 'Active subjects', value: stats.subjects },
                ]}
            />
            <section className="flex flex-col gap-4">
                <SectionHeader title="Teachers waiting for approval" />
                <DataTable
                    columns={columns}
                    rows={pendingTeachers}
                    rowKey={user => user.id}
                    empty="No teacher is waiting for approval."
                />
            </section>
        </>
    );
}
