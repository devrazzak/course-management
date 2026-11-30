export function EmptyState({ children }: { children: string }) {
    return (
        <p className="rounded-xl border border-border bg-card px-4 py-8 text-center text-sm text-muted-foreground">
            {children}
        </p>
    );
}
