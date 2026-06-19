// components/anime-type-filter.tsx
import { Link } from '@inertiajs/react';
import { route } from 'ziggy-js';

const FILTERS = [
    { label: 'All', type: null },
    { label: 'TV', type: 'tv' },
    { label: 'Movie', type: 'movie' },
    { label: 'OVA', type: 'ova' },
    { label: 'ONA', type: 'ona' },
    { label: 'Special', type: 'special' },
    { label: 'Music', type: 'music' },
];

export default function AnimeTypeFilter({
    routeName,
    activeType,
}: {
    routeName: string;
    activeType: string;
}) {
    return (
        <div className="flex flex-wrap gap-2">
            {FILTERS.map(({ label, type }) => {
                const isActive = (type ?? 'all') === activeType;

                return (
                    <Link
                        key={label}
                        href={route(routeName, type ? { type } : {})}
                        preserveScroll
                        className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                            isActive
                                ? 'bg-red-500 text-white'
                                : 'bg-muted text-muted-foreground hover:bg-muted/80'
                        }`}
                    >
                        {label}
                    </Link>
                );
            })}
        </div>
    );
}
