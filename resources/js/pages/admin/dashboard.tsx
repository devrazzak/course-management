import { PendingTeacherCards } from '@/components/admin/pending-teacher-cards';
import { StatCards } from '@/components/dashboard/stat-cards';
import { PageHeader } from '@/components/page-header';
import { SectionHeader } from '@/components/section-header';
import { index as batches } from '@/routes/admin/batches';
import { index as users } from '@/routes/admin/users';
import type { User } from '@/types/models';

type AdminDashboardProps = {
    stats: { pending_teachers: number; teachers: number; students: number; batches: number; subjects: number };
    pendingTeachers: User[];
};

export default function AdminDashboard({ stats, pendingTeachers }: AdminDashboardProps) {
    return (
        <>
            <PageHeader title="Dashboard" />
            <StatCards
                stats={[
                    {
                        label: 'Pending teachers',
                        value: stats.pending_teachers,
                        tone: 'primary',
                        href: users.url({ query: { status: 'pending' } }),
                    },
                    {
                        label: 'Active teachers',
                        value: stats.teachers,
                        tone: 'secondary',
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
                <PendingTeacherCards teachers={pendingTeachers} />
            </section>
        </>
    );
}
