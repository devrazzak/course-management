import { Head, Link } from '@inertiajs/react';
import { Button, Heading, Text } from '@rax-ds/ui';

import { home } from '@/routes';

const messages: Record<number, string> = {
    403: 'You do not have access to this page.',
    404: 'This page does not exist.',
    413: 'The upload is larger than the server allows.',
    503: 'The site is being updated. Please try again soon.',
};

export default function ErrorPage({ status }: { status: number }) {
    const message = messages[status] ?? 'Something went wrong. Please try again.';

    return (
        <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
            <Head title={`Error ${status}`} />
            <Heading as="h1">{status}</Heading>
            <Text color="muted">{message}</Text>
            <Button asChild size="sm">
                <Link href={home()}>Go to dashboard</Link>
            </Button>
        </main>
    );
}
