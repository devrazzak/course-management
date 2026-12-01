import type { ComponentType } from 'react';

import { BatchIcon, DashboardIcon, ReportIcon, SubjectIcon, TaskIcon, UsersIcon } from '@/components/icons';
import { dashboard as adminDashboard } from '@/routes/admin';
import { index as adminBatches } from '@/routes/admin/batches';
import { index as adminReports } from '@/routes/admin/reports';
import { index as adminUsers } from '@/routes/admin/users';
import { dashboard as studentDashboard } from '@/routes/student';
import { index as studentAssignments } from '@/routes/student/assignments';
import { index as studentSubjects } from '@/routes/student/subjects';
import { dashboard as teacherDashboard } from '@/routes/teacher';
import { index as teacherAssignments } from '@/routes/teacher/assignments';
import { index as teacherBatches } from '@/routes/teacher/batches';
import { index as teacherSubjects } from '@/routes/teacher/subjects';
import type { UserRole } from '@/types/models';

type NavigationItem = { label: string; href: string; icon: ComponentType };

export const navigation: Record<UserRole, NavigationItem[]> = {
    admin: [
        { label: 'Dashboard', href: adminDashboard.url(), icon: DashboardIcon },
        { label: 'Users', href: adminUsers.url(), icon: UsersIcon },
        { label: 'Batches', href: adminBatches.url(), icon: BatchIcon },
        { label: 'Reports', href: adminReports.url(), icon: ReportIcon },
    ],
    teacher: [
        { label: 'Dashboard', href: teacherDashboard.url(), icon: DashboardIcon },
        { label: 'Batches', href: teacherBatches.url(), icon: BatchIcon },
        { label: 'Subjects', href: teacherSubjects.url(), icon: SubjectIcon },
        { label: 'Assignments', href: teacherAssignments.url(), icon: TaskIcon },
    ],
    student: [
        { label: 'Dashboard', href: studentDashboard.url(), icon: DashboardIcon },
        { label: 'Subjects', href: studentSubjects.url(), icon: SubjectIcon },
        { label: 'Assignments', href: studentAssignments.url(), icon: TaskIcon },
    ],
};
