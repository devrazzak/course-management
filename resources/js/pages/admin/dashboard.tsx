import { PendingTeacherCards } from '@/components/admin/pending-teacher-cards';
import { DashboardBanner } from '@/components/dashboard/dashboard-banner';
import { SectionHeader } from '@/components/section-header';
import { plural } from '@/lib/plural';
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
            <DashboardBanner
                headline={
                    stats.pending_teachers > 0
                        ? `${plural(stats.pending_teachers, 'teacher')} waiting for approval`
                        : 'No teacher is waiting for approval'
                }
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
                <PendingTeacherCards teachers={pendingTeachers} />
            </section>
        </>
    );
}
