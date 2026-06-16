import AppLayout from '@/Layouts/AppLayout';

import HeroBanner from '@/components/show-hero-banner ';
import Synopsis from '@/components/section-synopsis';
import Trailer from '@/components/section-trailer';
import Characters from '@/components/section-characters';
import Episodes from '@/components/section-episodes';
import Information from '@/components/section-information';
import ThemeSongs from '@/components/section-theme-songs';

import { useState, useEffect } from 'react';
import { route } from 'ziggy-js';

export default function Show({ animeId }: { animeId: number }) {
    const [anime, setAnime] = useState<any | null>(null);
    const [characters, setCharacter] = useState<any[] | null>(null);
    const [episodes, setEpisodes] = useState<any[] | null>(null);
    const [themeSongs, setThemeSongs] = useState<any[] | null>(null);

    useEffect(() => {
        fetch(route('anime.data', animeId))
            .then((r) => r.json())
            .then((d) => setAnime(d.anime));
        fetch(route('anime.characters', animeId))
            .then((r) => r.json())
            .then((d) => setCharacter(d.characters));
        fetch(route('anime.episodes', animeId))
            .then((r) => r.json())
            .then((d) => setEpisodes(d.episodes));
        fetch(route('anime.themeSongs', animeId))
            .then((r) => r.json())
            .then((d) => setThemeSongs(d.themeSongs));
    }, []);

    return (
        <>
            {anime === null ? (
                <div className="h-[540px] w-full animate-pulse bg-gray-200 dark:bg-gray-800" />
            ) : (
                <HeroBanner anime={anime} />
            )}

            <main className="mx-auto w-full max-w-7xl p-6">
                <div className="grid gap-8 md:grid-cols-3">
                    <div className="space-y-12 md:col-span-2">
                        {anime === null ? (
                            <div className="h-32 w-full animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800" />
                        ) : (
                            <Synopsis synopsis={anime.synopsis} />
                        )}

                        {anime === null ? (
                            <div className="h-48 w-full animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800" />
                        ) : (
                            <Trailer trailer={anime.trailer.embed_url} />
                        )}

                        {characters === null ? (
                            <div className="h-48 w-full animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800" />
                        ) : (
                            <Characters characters={characters} />
                        )}

                        {episodes === null ? (
                            <div className="h-48 w-full animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800" />
                        ) : (
                            <Episodes episodes={episodes} />
                        )}
                    </div>
                    <div className="space-y-8">
                        {anime === null ? (
                            <div className="h-64 w-full animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800" />
                        ) : (
                            <Information anime={anime} />
                        )}

                        {themeSongs === null ? (
                            <div className="h-32 w-full animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800" />
                        ) : (
                            <ThemeSongs songs={themeSongs} />
                        )}
                    </div>
                </div>
            </main>
        </>
    );
}

Show.layout = (page: any) => <AppLayout>{page}</AppLayout>;
