/** CSE-4205 → 4205 */
export function courseNumber(code: string) {
    return code.split('-').at(-1) ?? code;
}
