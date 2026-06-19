import AppLayout from '@/Layouts/AppLayout';
import { Link } from '@inertiajs/react';

import AnimeCard from '@/components/anime-card';
import PagePaginate from '@/components/pagination';
import AnimePageHeading from '@/components/anime-page-heading';
import AnimeTypeFilter from '@/components/anime-type-filter';

import { Tv } from 'lucide-react';
import { route } from 'ziggy-js';

type Pagination = {
    current_page: number;
    has_next_page: boolean;
    last_visible_page: number;
};

export default function Season({
    seasonAnimes,
    pagination,
    activeType,
}: {
    seasonAnimes: any;
    pagination: Pagination;
    activeType: string;
}) {
    return (
        <main className="mx-auto mt-4 max-w-7xl space-y-8 p-6">
            <AnimePageHeading
                icon={
                    <Tv
                        size={32}
                        strokeWidth={3}
                        className="rounded bg-blue-100 p-2 text-blue-600"
                    />
                }
                title="In Season"
                desc="Anime airing this season"
            />

            <AnimeTypeFilter
                routeName="anime.page.season"
                activeType={activeType}
            />

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
                {seasonAnimes?.map((anime: any) => (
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
                routeName="anime.page.season"
                activeType={activeType}
            />
        </main>
    );
}

Season.layout = (page: any) => <AppLayout>{page}</AppLayout>;
