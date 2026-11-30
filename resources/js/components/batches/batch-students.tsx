import { DataTable, type Column } from '@/components/data-table';
import { Pagination } from '@/components/pagination';
import { UserStatusBadge } from '@/components/user-status-badge';
import type { Paginated, Student } from '@/types/models';

const columns: Column<Student>[] = [
    { header: 'University ID', cell: student => student.university_id },
    { header: 'Name', cell: student => <span className="font-medium">{student.name}</span> },
    { header: 'Email', cell: student => student.email ?? '–' },
    { header: 'Status', cell: student => <UserStatusBadge status={student.status} /> },
];

export function BatchStudents({ students }: { students: Paginated<Student> }) {
    return (
        <div className="flex flex-col gap-6">
            <DataTable
                columns={columns}
                rows={students.data}
                rowKey={student => student.id}
                empty="This batch has no students yet. The admin adds them."
            />
            <Pagination links={students.links} meta={students.meta} />
        </div>
    );
}
