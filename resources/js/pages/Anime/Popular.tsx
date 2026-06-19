import AppLayout from '@/Layouts/AppLayout';
import { Link } from '@inertiajs/react';

import AnimeCard from '@/components/anime-card';
import PagePaginate from '@/components/pagination';
import AnimePageHeading from '@/components/anime-page-heading';
import AnimeTypeFilter from '@/components/anime-type-filter';

import { Star } from 'lucide-react';
import { route } from 'ziggy-js';

type Pagination = {
    current_page: number;
    has_next_page: boolean;
    last_visible_page: number;
};

export default function Popular({
    popularAnimes,
    pagination,
    activeType,
}: {
    popularAnimes: any;
    pagination: Pagination;
    activeType: string;
}) {
    return (
        <main className="mx-auto mt-4 max-w-7xl space-y-8 p-6">
            <AnimePageHeading
                icon={
                    <Star
                        size={32}
                        strokeWidth={3}
                        className="rounded bg-yellow-100 p-2 text-yellow-600"
                    />
                }
                title="Popular"
                desc="Most popular anime all time"
            />

            <AnimeTypeFilter
                routeName="anime.page.popular"
                activeType={activeType}
            />

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
                {popularAnimes?.map((anime: any) => (
                    <Link
                        href={route('anime.show', anime.mal_id)}
                        key={anime.mal_id}
                    >
                        <AnimeCard anime={anime} />
                    </Link>
                ))}
            </div>

            <PagePaginate
                pagination={pagination}
                routeName="anime.page.popular"
                activeType={activeType}
            />
        </main>
    );
}

Popular.layout = (page: any) => <AppLayout>{page}</AppLayout>;
