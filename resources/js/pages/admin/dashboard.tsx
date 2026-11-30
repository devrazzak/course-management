import { Head } from '@inertiajs/react';

import { PendingTeacherList } from '@/components/admin/pending-teacher-list';
import { DashboardPanel } from '@/components/dashboard/dashboard-panel';
import { PanelList } from '@/components/dashboard/panel-list';
import { StatTiles } from '@/components/dashboard/stat-tiles';
import { BanIcon, BatchIcon, StudentIcon, UsersIcon } from '@/components/icons';
import { plural } from '@/lib/plural';
import { index as batchesIndex } from '@/routes/admin/batches';
import { index as usersIndex } from '@/routes/admin/users';
import type { Batch, TeacherLoad, User } from '@/types/models';

type AdminDashboardProps = {
    stats: { pending_teachers: number; teachers: number; students: number; batches: number; disabled: number };
    pendingTeachers: User[];
    teachers: TeacherLoad[];
    batches: Batch[];
};

export default function AdminDashboard({ stats, pendingTeachers, teachers, batches }: AdminDashboardProps) {
    const teachersUrl = usersIndex.url({ query: { role: 'teacher' } });

    return (
        <>
            <Head title="Dashboard" />

            {stats.pending_teachers > 0 && (
                <DashboardPanel
                    title={`Teachers waiting for approval (${stats.pending_teachers})`}
                    link={{ label: 'All pending', href: usersIndex.url({ query: { status: 'pending' } }) }}
                >
                    <PendingTeacherList teachers={pendingTeachers} />
                </DashboardPanel>
            )}

            <StatTiles
                stats={[
                    {
                        label: 'Active teachers',
                        value: stats.teachers,
                        href: teachersUrl,
                        icon: <UsersIcon />,
                        tone: 'info',
                    },
                    {
                        label: 'Active students',
                        value: stats.students,
                        href: usersIndex.url({ query: { role: 'student' } }),
                        icon: <StudentIcon />,
                        tone: 'destructive',
                    },
                    {
                        label: 'Batches',
                        value: stats.batches,
                        href: batchesIndex.url(),
                        icon: <BatchIcon />,
                        tone: 'info',
                    },
                    {
                        label: 'Disabled accounts',
                        value: stats.disabled,
                        href: usersIndex.url({ query: { status: 'disabled' } }),
                        icon: <BanIcon />,
                        tone: 'destructive',
                    },
                ]}
            />

            <div className="grid gap-4 lg:grid-cols-2">
                <DashboardPanel title="Teachers and their subjects" link={{ label: 'All teachers', href: teachersUrl }}>
                    <PanelList
                        rows={teachers.map(teacher => ({
                            id: teacher.id,
                            title: teacher.name,
                            detail: teacher.designation,
                            note: plural(teacher.subjects_count, 'active subject'),
                        }))}
                        icon={<UsersIcon />}
                        tone="info"
                        empty="No active teachers yet."
                    />
                </DashboardPanel>
                <DashboardPanel title="Batches" link={{ label: 'All batches', href: batchesIndex.url() }}>
                    <PanelList
                        rows={batches.map(batch => ({
                            id: batch.id,
                            title: batch.name,
                            detail: plural(batch.subjects_count ?? 0, 'active subject'),
                            note: plural(batch.students_count ?? 0, 'student'),
                        }))}
                        icon={<BatchIcon />}
                        tone="info"
                        empty="No batches yet."
                    />
                </DashboardPanel>
            </div>
        </>
    );
}
