import { router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

const VISIBLE_MS = 6000;

/** The flash message of the last visit, until it times out or is closed. */
export function useFlashToast() {
    const { flash } = usePage().props;
    const [toast, setToast] = useState<typeof flash | null>(flash);

    useEffect(() => router.on('success', event => setToast(event.detail.page.props.flash)), []);

    useEffect(() => {
        const timer = setTimeout(() => setToast(null), VISIBLE_MS);

        return () => clearTimeout(timer);
    }, [toast]);

    return { toast, close: () => setToast(null) };
}
