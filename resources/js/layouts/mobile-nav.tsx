import { Button, Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from '@rax-ds/ui';
import { useState } from 'react';

import { SidebarNav } from '@/layouts/sidebar-nav';
import { appName } from '@/lib/app-name';
import type { UserRole } from '@/types/models';

export function MobileNav({ role }: { role: UserRole }) {
    const [open, setOpen] = useState(false);

    return (
        <Drawer open={open} onOpenChange={setOpen}>
            <DrawerTrigger asChild>
                <Button variant="surface" size="xs" className="lg:hidden">
                    Menu
                </Button>
            </DrawerTrigger>
            <DrawerContent side="left" size="sm" className="bg-(--rax-color-blue-950) text-white">
                <DrawerHeader>
                    <DrawerTitle className="text-white">{appName}</DrawerTitle>
                    <DrawerDescription className="sr-only">Main navigation</DrawerDescription>
                </DrawerHeader>
                <div className="px-4">
                    <SidebarNav role={role} onNavigate={() => setOpen(false)} />
                </div>
            </DrawerContent>
        </Drawer>
    );
}
