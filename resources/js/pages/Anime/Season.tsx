import AppLayout from '@/Layouts/AppLayout';
import { Link } from '@inertiajs/react';

import AnimeCard from '@/components/anime-card';
import PagePaginate from '@/components/pagination';

import { Flame } from 'lucide-react';
import { route } from 'ziggy-js';

type Pagination = {
    current_page: number;
    has_next_page: boolean;
    last_visible_page: number;
};

export default function Season({
    seasonAnimes,
    pagination,
}: {
    seasonAnimes: any;
    pagination: Pagination;
}) {
    return (
        <main className="mx-auto mt-4 max-w-7xl space-y-6 p-6">
            <div className="flex items-center gap-2">
                <Flame
                    size={32}
                    strokeWidth={3}
                    className="rounded bg-red-100 p-2 text-red-600"
                />
                <h1 className="text-xl font-bold">Trending</h1>
            </div>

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
            />
        </main>
    );
}

Season.layout = (page: any) => <AppLayout>{page}</AppLayout>;
