import { Tile } from '@/components/tile';
import { dateParts } from '@/lib/date';

export function DueTile({ dueAt, isClosed }: { dueAt: string; isClosed: boolean }) {
    const { day, month } = dateParts(dueAt);

    return <Tile value={day} label={month} tone={isClosed ? 'muted' : 'primary'} />;
}
