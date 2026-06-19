import AppLayout from '@/Layouts/AppLayout';
import { Link } from '@inertiajs/react';

import AnimeCard from '@/components/anime-card';
import PagePaginate from '@/components/pagination';
import AnimeTypeFilter from '@/components/anime-type-filter';
import AnimePageHeading from '@/components/anime-page-heading';

import { Flame } from 'lucide-react';
import { route } from 'ziggy-js';

type Pagination = {
    current_page: number;
    has_next_page: boolean;
    last_visible_page: number;
};

export default function Trending({
    trendingAnimes,
    pagination,
    activeType,
}: {
    trendingAnimes: any;
    pagination: Pagination;
    activeType: string;
}) {
    return (
        <main className="mx-auto mt-4 max-w-7xl space-y-8 p-6">
            <AnimePageHeading
                icon={
                    <Flame
                        size={32}
                        strokeWidth={3}
                        className="rounded bg-red-100 p-2 text-red-600"
                    />
                }
                title="Trending"
                desc="Top trending animes this season"
            />

            <AnimeTypeFilter
                routeName="anime.page.trending"
                activeType={activeType}
            />

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
                {trendingAnimes?.map((anime: any) => (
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
                routeName="anime.page.trending"
                activeType={activeType}
            />
        </main>
    );
}

Trending.layout = (page: any) => <AppLayout>{page}</AppLayout>;
