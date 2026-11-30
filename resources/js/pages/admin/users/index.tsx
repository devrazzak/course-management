import { Link } from '@inertiajs/react';
import { Button } from '@rax-ds/ui';

import { UserFilters, type UserFilterValues } from '@/components/admin/user-filters';
import { UserRowActions } from '@/components/admin/user-row-actions';
import { DataTable, type Column } from '@/components/data-table';
import { PageHeader } from '@/components/page-header';
import { Pagination } from '@/components/pagination';
import { UserStatusBadge } from '@/components/user-status-badge';
import { create as createStudent } from '@/routes/admin/students';
import { create as createImport } from '@/routes/admin/students/import';
import { create as createTeacher } from '@/routes/admin/teachers';
import type { Option, Paginated, User } from '@/types/models';

type UsersIndexProps = {
    users: Paginated<User>;
    filters: UserFilterValues;
    roles: Option[];
    statuses: Option[];
    batches: Option[];
};

export default function UsersIndex({ users, filters, roles, statuses, batches }: UsersIndexProps) {
    const columns: Column<User>[] = [
        { header: 'Name', cell: user => <UserName user={user} /> },
        { header: 'University ID', cell: user => user.university_id ?? '–' },
        { header: 'Role', cell: user => <span className="capitalize">{user.role}</span> },
        { header: 'Batch / designation', cell: user => user.batch_name ?? user.designation ?? '–' },
        { header: 'Status', cell: user => <UserStatus user={user} /> },
        { header: 'Actions', align: 'right', cell: user => <UserRowActions user={user} batches={batches} /> },
    ];

    return (
        <>
            <PageHeader
                title="Users"
                description="Accounts are never deleted, only disabled."
                actions={
                    <>
                        <Button asChild variant="surface" size="sm">
                            <Link href={createImport()}>Import students</Link>
                        </Button>
                        <Button asChild variant="surface" size="sm">
                            <Link href={createTeacher()}>Add teacher</Link>
                        </Button>
                        <Button asChild size="sm">
                            <Link href={createStudent()}>Add student</Link>
                        </Button>
                    </>
                }
            />
            <UserFilters filters={filters} roles={roles} statuses={statuses} />
            <DataTable
                columns={columns}
                rows={users.data}
                rowKey={user => user.id}
                empty="No users match these filters."
            />
            <Pagination links={users.links} meta={users.meta} />
        </>
    );
}

function UserStatus({ user }: { user: User }) {
    return (
        <div className="flex max-w-60 flex-col gap-1 whitespace-normal">
            <UserStatusBadge status={user.status} />
            {user.reject_reason && <span className="text-muted-foreground">{user.reject_reason}</span>}
        </div>
    );
}

function UserName({ user }: { user: User }) {
    return (
        <div className="flex flex-col">
            <span className="font-medium">{user.name}</span>
            <span className="text-muted-foreground">{user.email ?? '–'}</span>
        </div>
    );
}
