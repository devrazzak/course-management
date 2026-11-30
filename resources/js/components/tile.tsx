import { cn } from '@rax-ds/ui';

type TileTone = 'primary' | 'secondary' | 'muted';

const tones: Record<TileTone, string> = {
    primary: 'bg-destructive-subtle text-primary',
    secondary: 'bg-info-subtle text-info-subtle-foreground',
    muted: 'bg-muted text-muted-foreground',
};

type TileProps = { value: string | number; label: string; tone: TileTone };

/** The square at the start of a card: a date, a lecture number or marks. */
export function Tile({ value, label, tone }: TileProps) {
    return (
        <div className={cn('flex size-14 shrink-0 flex-col items-center justify-center rounded-lg', tones[tone])}>
            <span className="text-lg leading-6 font-semibold tabular-nums">{value}</span>
            <span className="text-xs">{label}</span>
        </div>
    );
}
