import AppLayout from '@/Layouts/AppLayout';

import AnimeCard from '@/components/anime-card';
import HeroBanner from '@/components/hero-banner';

import { Clock, Flame, Star, Tv, ArrowRight } from 'lucide-react';

import { Link } from '@inertiajs/react';
import { route } from 'ziggy-js';

export default function Index({
    topAnimes,
    trendingAnimes,
    inSeasonAnimes,
    popularAnimes,
    upcomingAnimes,
}: {
    topAnimes: any[];
    trendingAnimes: any[];
    inSeasonAnimes: any[];
    popularAnimes: any[];
    upcomingAnimes: any[];
}) {
    const sections = [
        {
            title: 'Trending',
            data: trendingAnimes,
            icon: (
                <Flame
                    size={32}
                    strokeWidth={3}
                    className="rounded bg-red-100 p-2 text-red-600"
                />
            ),
        },
        {
            title: 'In Season',
            data: inSeasonAnimes,
            icon: (
                <Tv
                    size={32}
                    strokeWidth={3}
                    className="rounded bg-blue-100 p-2 text-blue-600"
                />
            ),
        },
        {
            title: 'Popular',
            data: popularAnimes,
            icon: (
                <Star
                    size={32}
                    strokeWidth={3}
                    className="rounded bg-yellow-100 p-2 text-yellow-600"
                />
            ),
        },
        {
            title: 'Upcoming',
            data: upcomingAnimes,
            icon: (
                <Clock
                    size={32}
                    strokeWidth={3}
                    className="rounded bg-green-100 p-2 text-green-600"
                />
            ),
        },
    ];

    return (
        <>
            <HeroBanner animes={topAnimes.slice(0, 5)} />

            <main className="mx-auto max-w-7xl space-y-12 p-6">
                {sections.map(({ title, data, icon }) => (
                    <section key={title}>
                        <div className="mb-4 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                {icon}
                                <h1 className="text-xl font-bold"> {title}</h1>
                            </div>
                            <Link className="flex items-center gap-1 text-sm text-blue-500">
                                View All
                                <ArrowRight size={14} />
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
                            {data.map((anime) => (
                                <div>
                                    <Link
                                        key={anime.mal_id}
                                        href={route('anime.show', anime.mal_id)}
                                    >
                                        <AnimeCard anime={anime} />
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </section>
                ))}
            </main>
        </>
    );
}

Index.layout = (page: any) => <AppLayout>{page}</AppLayout>;
