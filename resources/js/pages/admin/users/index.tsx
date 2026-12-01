import { Button } from '@rax-ds/ui';

import { AddStudentForm } from '@/components/admin/add-student-form';
import { AddTeacherForm } from '@/components/admin/add-teacher-form';
import { ImportResultDialog, type ImportResultData } from '@/components/admin/import-result-dialog';
import { ImportStudentsForm } from '@/components/admin/import-students-form';
import { UserFilters, type UserFilterValues } from '@/components/admin/user-filters';
import { UserRowActions } from '@/components/admin/user-row-actions';
import { DataTable, type Column } from '@/components/data-table';
import { FormDialog } from '@/components/form/form-dialog';
import { PageHeader } from '@/components/page-header';
import { Pagination } from '@/components/pagination';
import { UserStatusBadge } from '@/components/user-status-badge';
import type { Option, Paginated, UploadLimits, User } from '@/types/models';

type UsersIndexProps = {
    users: Paginated<User>;
    filters: UserFilterValues;
    roles: Option[];
    statuses: Option[];
    batches: Option[];
    csvLimits: UploadLimits;
    importResult: ImportResultData | null;
};

const newAccountHint = 'The account is active at once. The default password is the university ID.';

export default function UsersIndex({
    users,
    filters,
    roles,
    statuses,
    batches,
    csvLimits,
    importResult,
}: UsersIndexProps) {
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
                description="Disable an account to keep its work. Deleting it also removes that work."
                actions={
                    <>
                        <FormDialog
                            title="Import students"
                            description="Valid rows are added. Rows with a problem are skipped and listed."
                            trigger={
                                <Button variant="surface" size="sm">
                                    Import students
                                </Button>
                            }
                        >
                            <ImportStudentsForm batches={batches} limits={csvLimits} />
                        </FormDialog>
                        <FormDialog
                            title="Add teacher"
                            description={newAccountHint}
                            trigger={
                                <Button variant="surface" size="sm">
                                    Add teacher
                                </Button>
                            }
                        >
                            <AddTeacherForm />
                        </FormDialog>
                        <FormDialog
                            title="Add student"
                            description={newAccountHint}
                            trigger={<Button size="sm">Add student</Button>}
                        >
                            <AddStudentForm batches={batches} />
                        </FormDialog>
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
            {importResult && <ImportResultDialog result={importResult} />}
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
