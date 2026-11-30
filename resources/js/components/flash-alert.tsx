import { usePage } from '@inertiajs/react';
import { Alert, AlertTitle } from '@rax-ds/ui';

export function FlashAlert() {
    const { flash } = usePage().props;

    return (
        <>
            {flash.success && (
                <Alert variant="info-subtle">
                    <AlertTitle>{flash.success}</AlertTitle>
                </Alert>
            )}
            {flash.error && (
                <Alert variant="destructive-subtle">
                    <AlertTitle>{flash.error}</AlertTitle>
                </Alert>
            )}
        </>
    );
}
