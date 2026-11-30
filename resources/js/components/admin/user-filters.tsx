import { router } from '@inertiajs/react';
import { Button, Input } from '@rax-ds/ui';
import type { FormEvent } from 'react';

import { FilterSelect } from '@/components/form/filter-select';
import { index } from '@/routes/admin/users';
import type { Option } from '@/types/models';

export type UserFilterValues = { search?: string; role?: string; status?: string };

type UserFiltersProps = {
    filters: UserFilterValues;
    roles: Option[];
    statuses: Option[];
};

export function UserFilters({ filters, roles, statuses }: UserFiltersProps) {
    const apply = (changes: UserFilterValues) =>
        router.visit(index({ query: { ...filters, ...changes } }), { preserveState: true, replace: true });

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const search = new FormData(event.currentTarget).get('search');
        apply({ search: search ? String(search) : undefined });
    };

    return (
        <div className="flex flex-wrap gap-3">
            <form onSubmit={submit} className="flex min-w-64 flex-1 gap-2">
                <Input
                    size="sm"
                    className="bg-card"
                    type="search"
                    name="search"
                    aria-label="Search users"
                    placeholder="Name, email or university ID"
                    defaultValue={filters.search}
                />
                <Button type="submit" size="sm" variant="surface">
                    Search
                </Button>
            </form>
            <FilterSelect
                label="Role"
                allLabel="All roles"
                options={roles}
                value={filters.role}
                onChange={role => apply({ role })}
            />
            <FilterSelect
                label="Status"
                allLabel="All statuses"
                options={statuses}
                value={filters.status}
                onChange={status => apply({ status })}
            />
        </div>
    );
}
