import { Link } from '@inertiajs/react';
import { Button } from '@rax-ds/ui';

type FormActionsProps = { submitLabel: string; processing: boolean; cancelUrl: string };

export function FormActions({ submitLabel, processing, cancelUrl }: FormActionsProps) {
    return (
        <div className="flex gap-2">
            <Button type="submit" size="sm" loading={processing}>
                {submitLabel}
            </Button>
            <Button asChild variant="surface" size="sm">
                <Link href={cancelUrl}>Cancel</Link>
            </Button>
        </div>
    );
}
