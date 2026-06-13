import { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { route } from 'ziggy-js';

interface Anime {
    mal_id: number;
    title: string;
    synopsis: string;
    score: number;
    episodes: number;
    type: string;
    year: number;
    genres: { name: string }[];
    studios: { name: string }[];
    trailer?: { embed_url?: string };
    images: { jpg: { large_image_url: string } };
    banner_image?: string | null;
}

export default function HeroBanner({ animes }: { animes: Anime[] }) {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % animes.length);
        }, 6000);
        return () => clearInterval(timer);
    }, [animes.length]);

    const anime = animes[current];

    const embedUrl = anime.trailer?.embed_url;
    const match = embedUrl?.match(/embed\/([a-zA-Z0-9_-]+)/);
    const landscape =
        anime.banner_image ??
        (match
            ? `https://img.youtube.com/vi/${match[1]}/maxresdefault.jpg`
            : anime.images.jpg.large_image_url);

    return (
        <div className="relative h-[540px] w-full overflow-hidden">
            {/* BACKGROUND IMAGE */}
            <img
                key={anime.mal_id}
                src={landscape}
                alt={anime.title}
                className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
            />

            {/* GRADIENT OVERLAYS */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* CONTENT */}
            <div className="absolute inset-0 z-10 flex items-center">
                <div className="mx-auto w-full max-w-7xl px-6">
                    <div className="max-w-lg space-y-3">
                        {/* BADGES */}
                        <div className="flex items-center gap-2">
                            {anime.score && (
                                <span className="flex items-center gap-1 rounded bg-red-600 px-2 py-1 text-xs font-semibold text-white">
                                    ⭐ {anime.score}
                                </span>
                            )}
                            <span className="rounded bg-white/20 px-2 py-1 text-xs text-white backdrop-blur-sm">
                                {anime.type} · {anime.year}
                            </span>
                        </div>

                        {/* TITLE */}
                        <h1 className="text-4xl leading-tight font-black tracking-wide text-white uppercase">
                            {anime.title}
                        </h1>

                        {/* META */}
                        <div className="flex items-center gap-2 text-sm text-white/80">
                            {anime.score && <span>⭐ {anime.score}</span>}
                            {anime.studios?.[0] && (
                                <>
                                    <span>•</span>
                                    <span>{anime.studios[0].name}</span>
                                </>
                            )}
                            {anime.episodes && (
                                <>
                                    <span>•</span>
                                    <span>{anime.episodes} eps.</span>
                                </>
                            )}
                        </div>

                        {/* GENRES */}
                        <div className="flex flex-wrap gap-2">
                            {anime.genres?.slice(0, 3).map((g) => (
                                <span
                                    key={g.name}
                                    className="rounded-full border border-white/40 px-3 py-1 text-xs text-white"
                                >
                                    {g.name}
                                </span>
                            ))}
                        </div>

                        {/* SYNOPSIS */}
                        <p className="line-clamp-3 text-sm leading-relaxed text-white/70">
                            {anime.synopsis}
                        </p>

                        {/* BUTTON */}
                        <Link
                            href={route('anime.show', anime.mal_id)}
                            className="inline-flex items-center gap-2 rounded bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700"
                        >
                            ▶ View details
                        </Link>
                    </div>
                </div>
            </div>

            {/* DOTS */}
            <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-2">
                {animes.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrent(i)}
                        className={`h-2 rounded-full transition-all ${
                            i === current ? 'w-6 bg-red-600' : 'w-2 bg-white/40'
                        }`}
                    />
                ))}
            </div>

            <div className="absolute right-0 bottom-0 left-0 h-64 bg-gradient-to-t from-background to-transparent" />
        </div>
    );
}
