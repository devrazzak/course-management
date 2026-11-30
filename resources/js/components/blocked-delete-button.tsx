import { Button, Tooltip, TooltipContent, TooltipTrigger } from '@rax-ds/ui';
import { useState, type SyntheticEvent } from 'react';

/** Not `disabled`, as a disabled button gets no hover, focus or click to show the reason. */
export function BlockedDeleteButton({ reason }: { reason: string }) {
    const [open, setOpen] = useState(false);

    // A tooltip closes on a press by default; here a press shows the reason, also on touch screens
    const keepOpen = (event: SyntheticEvent) => {
        event.preventDefault();
        setOpen(true);
    };

    return (
        <Tooltip open={open} onOpenChange={setOpen}>
            <TooltipTrigger asChild>
                <Button
                    variant="destructive"
                    size="sm"
                    aria-disabled
                    className="cursor-not-allowed opacity-50 hover:bg-destructive-subtle"
                    onPointerDown={keepOpen}
                    onClick={keepOpen}
                >
                    Delete
                </Button>
            </TooltipTrigger>
            <TooltipContent collisionPadding={16}>{reason}</TooltipContent>
        </Tooltip>
    );
}
