import { Alert, AlertAction, AlertTitle, Button } from '@rax-ds/ui';

import { useFlashToast } from '@/hooks/use-flash-toast';

export function FlashToast() {
    const { toast, close } = useFlashToast();
    const message = toast?.error ?? toast?.success;

    if (!message) {
        return null;
    }

    return (
        <div className="fixed top-4 right-4 left-4 z-50 sm:left-auto sm:w-96">
            <Alert variant={toast?.error ? 'destructive-subtle' : 'info-subtle'} className="shadow-lg">
                <AlertTitle>{message}</AlertTitle>
                <AlertAction>
                    <Button variant="link" size="xs" onClick={close}>
                        Close
                    </Button>
                </AlertAction>
            </Alert>
        </div>
    );
}
