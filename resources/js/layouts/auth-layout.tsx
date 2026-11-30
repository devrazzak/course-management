import { Card, CardContent, Heading } from '@rax-ds/ui';
import type { ReactNode } from 'react';

import { FlashAlert } from '@/components/flash-alert';

export default function AuthLayout({ children }: { children: ReactNode }) {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-muted px-4 py-10">
            <Heading as="h1" size="2xl">
                Course Management
            </Heading>

            <Card padding="lg" className="w-full max-w-md">
                <CardContent className="flex flex-col gap-5">
                    <FlashAlert />
                    {children}
                </CardContent>
            </Card>
        </main>
    );
}
