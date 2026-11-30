/** 3 of 4 → 75; nothing to count gives 0. */
export function percent(part: number, whole: number) {
    return whole > 0 ? Math.round((part / whole) * 100) : 0;
}
