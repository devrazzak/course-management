import { Card, CardContent } from '@rax-ds/ui';
import type { ReactNode } from 'react';

import { FlashToast } from '@/components/flash-toast';

export default function AuthLayout({ children }: { children: ReactNode }) {
    return (
        <main className="grid min-h-screen bg-muted lg:grid-cols-2">
            <FlashToast />
            <div className="flex flex-col justify-center gap-4 bg-primary p-6 text-primary-foreground lg:p-16">
                <h1 className="text-2xl font-semibold lg:text-4xl">Course Management</h1>
                <p className="max-w-md lg:text-lg">Lectures, assignments and grades for your batch, in one place</p>
            </div>
            <div className="flex items-start justify-center px-4 py-10 lg:items-center">
                <Card padding="lg" className="w-full max-w-md">
                    <CardContent className="flex flex-col gap-5">{children}</CardContent>
                </Card>
            </div>
        </main>
    );
}
