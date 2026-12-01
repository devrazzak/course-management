import { plural } from '@/lib/plural';

type Counted = [count: number, noun: string];

/** "2 lectures, 1 assignment and 5 submissions", leaving out what there is none of. */
function listCounts(counts: Counted[]) {
    const parts = counts.filter(([count]) => count > 0).map(([count, noun]) => plural(count, noun));
    const last = parts.pop();

    return parts.length > 0 ? `${parts.join(', ')} and ${last}` : (last ?? '');
}

/** The sentence of a delete confirmation: what goes too, and that it is final. */
export function deleteWarning(counts: Counted[]) {
    const list = listCounts(counts);

    return `${list ? `Also deleted, with their files and marks: ${list}. ` : ''}This cannot be undone.`;
}
