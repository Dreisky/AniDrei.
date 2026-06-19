import AppLayout from '@/Layouts/AppLayout';
import AnimeCard from '@/components/anime-card';
import HeroBanner from '@/components/hero-banner';
import { Clock, Flame, Star, Tv, ArrowRight } from 'lucide-react';
import { Link } from '@inertiajs/react';
import { route } from 'ziggy-js';
import { useEffect, useState } from 'react';

export default function Index() {
    const [topAnimes, setTopAnimes] = useState<any[] | null>(null);
    const [trendingAnimes, setTrendingAnimes] = useState<any[] | null>(null);
    const [inSeasonAnimes, setInSeasonAnimes] = useState<any[] | null>(null);
    const [popularAnimes, setPopularAnimes] = useState<any[] | null>(null);
    const [upcomingAnimes, setUpcomingAnimes] = useState<any[] | null>(null);

    useEffect(() => {
        fetch(route('anime.top'))
            .then((r) => r.json())
            .then((d) => {
                setTopAnimes(d.topAnimes);
            });
        fetch(route('anime.trending'))
            .then((r) => r.json())
            .then((d) => {
                setTrendingAnimes(d.trendingAnimes);
            });
        fetch(route('anime.inSeason'))
            .then((r) => r.json())
            .then((d) => {
                setInSeasonAnimes(d.inSeasonAnimes);
            });
        fetch(route('anime.popular'))
            .then((r) => r.json())
            .then((d) => {
                setPopularAnimes(d.popularAnimes);
            });
        fetch(route('anime.upcoming'))
            .then((r) => r.json())
            .then((d) => {
                setUpcomingAnimes(d.upcomingAnimes);
            });
    }, []);

    const sections = [
        {
            title: 'Trending',
            data: trendingAnimes,
            loading: !trendingAnimes,
            icon: (
                <Flame
                    size={32}
                    strokeWidth={3}
                    className="rounded bg-red-100 p-2 text-red-600"
                />
            ),
            routeName: 'anime.page.trending',
        },
        {
            title: 'In Season',
            data: inSeasonAnimes,
            loading: !inSeasonAnimes,
            icon: (
                <Tv
                    size={32}
                    strokeWidth={3}
                    className="rounded bg-blue-100 p-2 text-blue-600"
                />
            ),
            routeName: 'anime.page.season',
        },
        {
            title: 'Popular',
            data: popularAnimes,
            loading: !popularAnimes,
            icon: (
                <Star
                    size={32}
                    strokeWidth={3}
                    className="rounded bg-yellow-100 p-2 text-yellow-600"
                />
            ),
            routeName: 'anime.page.popular',
        },
        {
            title: 'Upcoming',
            data: upcomingAnimes,
            loading: !upcomingAnimes,
            icon: (
                <Clock
                    size={32}
                    strokeWidth={3}
                    className="rounded bg-green-100 p-2 text-green-600"
                />
            ),
            routeName: 'anime.page.upcoming',
        },
    ];

    return (
        <>
            {topAnimes === null ? (
                <div className="h-[540px] w-full animate-pulse bg-gray-200 dark:bg-gray-800" />
            ) : (
                <HeroBanner animes={topAnimes} />
            )}

            <main className="mx-auto max-w-7xl space-y-12 p-6">
                {sections.map(({ title, data, icon, loading, routeName }) => (
                    <section key={title}>
                        <div className="mb-4 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                {icon}
                                <h1 className="text-xl font-bold">{title}</h1>
                            </div>
                            <Link
                                href={route(routeName)}
                                className="flex items-center gap-1 text-sm text-blue-500"
                            >
                                View All <ArrowRight size={14} />
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
                            {loading
                                ? Array.from({ length: 12 }).map((_, i) => (
                                      <div
                                          key={i}
                                          className="h-64 animate-pulse rounded-xl bg-gray-200 dark:bg-gray-800"
                                      />
                                  ))
                                : data?.map((anime: any) => (
                                      <Link
                                          href={route(
                                              'anime.show',
                                              anime.mal_id,
                                          )}
                                          key={anime.mal_id}
                                      >
                                          <AnimeCard anime={anime} />
                                      </Link>
                                  ))}
                        </div>
                    </section>
                ))}
            </main>
        </>
    );
}

Index.layout = (page: any) => <AppLayout>{page}</AppLayout>;
