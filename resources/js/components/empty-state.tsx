export function EmptyState({ children }: { children: string }) {
    return (
        <p className="rounded-md border border-dashed border-border px-4 py-10 text-center text-sm text-muted-foreground">
            {children}
        </p>
    );
}
