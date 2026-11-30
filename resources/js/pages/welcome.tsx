import { Head } from '@inertiajs/react';
import { Button, Heading, Text } from '@rax-ds/ui';

export default function Welcome() {
    return (
        <>
            <Head title="Welcome" />

            <main className="flex min-h-screen flex-col items-center justify-center gap-4">
                <Heading as="h1">Course Management</Heading>
                <Text color="muted">Laravel, Inertia, React and Rax DS are connected.</Text>
                <Button>Get started</Button>
            </main>
        </>
    );
}
