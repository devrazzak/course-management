import { router, usePage } from '@inertiajs/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@rax-ds/ui';
import { useState, type ReactNode } from 'react';

type PageTab = {
    value: string;
    label: string;
    /** Button beside the tabs while this tab is open. */
    action?: ReactNode;
    content: ReactNode;
};

type PageTabsProps = { tabs: PageTab[]; defaultValue: string };

/** Tabs that keep the open one in the URL, so a link or the back button can return to it. */
export function PageTabs({ tabs, defaultValue }: PageTabsProps) {
    const { url } = usePage();
    const asked = new URL(url, window.location.origin).searchParams.get('tab');
    const [value, setValue] = useState(tabs.find(tab => tab.value === asked)?.value ?? defaultValue);

    const change = (next: string) => {
        const nextUrl = new URL(url, window.location.origin);
        nextUrl.searchParams.set('tab', next);
        setValue(next);
        router.replace({ url: nextUrl.pathname + nextUrl.search, preserveState: true, preserveScroll: true });
    };

    return (
        <Tabs value={value} onValueChange={change} className="gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border">
                <TabsList variant="line">
                    {tabs.map(tab => (
                        <TabsTrigger
                            key={tab.value}
                            value={tab.value}
                            className="after:bg-primary data-[state=active]:text-primary"
                        >
                            {tab.label}
                        </TabsTrigger>
                    ))}
                </TabsList>
                <div className="pb-2">{tabs.find(tab => tab.value === value)?.action}</div>
            </div>
            {tabs.map(tab => (
                <TabsContent key={tab.value} value={tab.value} className="flex flex-col gap-4">
                    {tab.content}
                </TabsContent>
            ))}
        </Tabs>
    );
}
