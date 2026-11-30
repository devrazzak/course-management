import { router } from '@inertiajs/react';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@rax-ds/ui';

import type { RouteDefinition } from '@/wayfinder';

export type Confirmation = {
    title: string;
    description: string;
    confirmLabel: string;
    action: RouteDefinition<'delete'> | RouteDefinition<'patch'>;
    destructive?: boolean;
};

type ConfirmDialogProps = {
    /** The dialog is open while there is a confirmation. */
    confirmation: Confirmation | null;
    onClose: () => void;
};

export function ConfirmDialog({ confirmation, onClose }: ConfirmDialogProps) {
    return (
        <AlertDialog open={confirmation !== null} onOpenChange={open => !open && onClose()}>
            {confirmation && (
                <AlertDialogContent size="sm">
                    <AlertDialogHeader>
                        <AlertDialogTitle>{confirmation.title}</AlertDialogTitle>
                        <AlertDialogDescription>{confirmation.description}</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel size="sm">Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            size="sm"
                            variant={confirmation.destructive ? 'destructive' : 'primary'}
                            onClick={() => router.visit(confirmation.action, { preserveScroll: true })}
                        >
                            {confirmation.confirmLabel}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            )}
        </AlertDialog>
    );
}
