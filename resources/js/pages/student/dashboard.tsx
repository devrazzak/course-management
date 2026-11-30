import { Head, Link } from '@inertiajs/react';
import { Button, Heading } from '@rax-ds/ui';

import { logout } from '@/routes';

export default function StudentDashboard() {
    return (
        <>
            <Head title="Dashboard" />
            <Heading as="h1">Dashboard</Heading>
            <Button asChild variant="link">
                <Link href={logout()}>Log out</Link>
            </Button>
        </>
    );
}
