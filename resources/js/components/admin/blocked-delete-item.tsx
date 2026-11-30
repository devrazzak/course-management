import { DropdownMenuItem, Tooltip, TooltipContent, TooltipTrigger } from '@rax-ds/ui';

/** Not `disabled`, as a disabled item gets no hover or focus to show the reason. */
export function BlockedDeleteItem({ reason }: { reason: string }) {
    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <DropdownMenuItem
                    variant="destructive"
                    aria-disabled
                    className="opacity-50"
                    // Keeps the menu open, so the reason stays readable
                    onSelect={event => event.preventDefault()}
                >
                    Delete
                </DropdownMenuItem>
            </TooltipTrigger>
            <TooltipContent side="left" collisionPadding={16}>
                {reason}
            </TooltipContent>
        </Tooltip>
    );
}
