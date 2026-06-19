import AppLayout from '@/Layouts/AppLayout';
import { Link } from '@inertiajs/react';

import AnimeCard from '@/components/anime-card';
import PagePaginate from '@/components/pagination';
import AnimePageHeading from '@/components/anime-page-heading';
import AnimeTypeFilter from '@/components/anime-type-filter';

import { Clock } from 'lucide-react';
import { route } from 'ziggy-js';

type Pagination = {
    current_page: number;
    has_next_page: boolean;
    last_visible_page: number;
};

export default function Upcoming({
    upcomingAnimes,
    pagination,
    activeType,
}: {
    upcomingAnimes: any;
    pagination: Pagination;
    activeType: string;
}) {
    return (
        <main className="mx-auto mt-4 max-w-7xl space-y-8 p-6">
            <AnimePageHeading
                icon={
                    <Clock
                        size={32}
                        strokeWidth={3}
                        className="rounded bg-green-100 p-2 text-green-600"
                    />
                }
                title="Upcoming"
                desc="Upcoming animes next season"
            />

            <AnimeTypeFilter
                routeName="anime.page.upcoming"
                activeType={activeType}
            />

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
                {upcomingAnimes?.map((anime: any) => (
                    <Link
                        href={route('anime.show', anime.mal_id)}
                        key={anime.mal_id}
                    >
                        <AnimeCard anime={anime} />
                    </Link>
                ))}
            </div>

            {upcomingAnimes.length === 0 && (
                <div className="flex h-[450px] w-full items-center justify-center text-muted-foreground">
                    No data found.
                </div>
            )}

            <PagePaginate
                pagination={pagination}
                routeName="anime.page.upcoming"
                activeType={activeType}
            />
        </main>
    );
}

Upcoming.layout = (page: any) => <AppLayout>{page}</AppLayout>;
