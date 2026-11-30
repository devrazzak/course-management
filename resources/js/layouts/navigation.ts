import { dashboard as adminDashboard } from '@/routes/admin';
import { index as adminBatches } from '@/routes/admin/batches';
import { index as adminReports } from '@/routes/admin/reports';
import { index as adminUsers } from '@/routes/admin/users';
import { dashboard as studentDashboard } from '@/routes/student';
import { index as studentSubjects } from '@/routes/student/subjects';
import { dashboard as teacherDashboard } from '@/routes/teacher';
import { index as teacherBatches } from '@/routes/teacher/batches';
import { index as teacherSubjects } from '@/routes/teacher/subjects';
import type { UserRole } from '@/types/models';

type NavigationItem = { label: string; href: string };

export const navigation: Record<UserRole, NavigationItem[]> = {
    admin: [
        { label: 'Dashboard', href: adminDashboard.url() },
        { label: 'Users', href: adminUsers.url() },
        { label: 'Batches', href: adminBatches.url() },
        { label: 'Reports', href: adminReports.url() },
    ],
    teacher: [
        { label: 'Dashboard', href: teacherDashboard.url() },
        { label: 'Subjects', href: teacherSubjects.url() },
        { label: 'Batches', href: teacherBatches.url() },
    ],
    student: [
        { label: 'Dashboard', href: studentDashboard.url() },
        { label: 'Subjects', href: studentSubjects.url() },
    ],
};
