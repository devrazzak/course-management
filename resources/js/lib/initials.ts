/** Md. Rifat Zaman → RZ, titles such as Md. or Dr. are left out. */
export function initials(name: string) {
    const words = name.split(' ').filter(word => word && !word.endsWith('.'));

    return [words.at(0), words.length > 1 ? words.at(-1) : '']
        .map(word => word?.charAt(0))
        .join('')
        .toUpperCase();
}
