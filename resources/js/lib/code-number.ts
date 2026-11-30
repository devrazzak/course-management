/** CSE-4205 → 4205, Batch-67 → 67 */
export function codeNumber(code: string) {
    return code.split('-').at(-1) ?? code;
}
