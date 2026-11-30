export function formatFileSize(bytes: number) {
    const kilobytes = bytes / 1024;

    return kilobytes < 1024 ? `${Math.max(1, Math.round(kilobytes))} KB` : `${(kilobytes / 1024).toFixed(1)} MB`;
}
