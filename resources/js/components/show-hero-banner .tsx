import { Button } from './ui/button';
import { ArrowLeft } from 'lucide-react';

import { Link } from '@inertiajs/react';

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

interface HeroBannerProps {
    anime: Anime;
}

export default function HeroBanner({ anime }: HeroBannerProps) {
    const embedUrl = anime.trailer?.embed_url;
    const match = embedUrl?.match(/embed\/([a-zA-Z0-9_-]+)/);
    const landscape =
        anime.banner_image ??
        (match
            ? `https://img.youtube.com/vi/${match[1]}/maxresdefault.jpg`
            : anime.images.jpg.large_image_url);

    return (
        <div className="relative h-[500px] w-full overflow-hidden">
            <img
                src={landscape}
                alt={anime.title}
                className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            <div className="absolute top-0 z-10 mb-16 flex w-full items-end">
                <div className="mx-auto w-full max-w-7xl p-6">
                    <Link href="/">
                        <Button className="bg-zinc-900/70 text-white">
                            <ArrowLeft /> Back
                        </Button>
                    </Link>
                </div>
            </div>

            <div className="absolute inset-0 z-10 mb-16 flex items-end">
                <div className="mx-auto flex w-full max-w-7xl items-end px-6">
                    <img
                        src={anime.images.jpg.large_image_url}
                        className="me-8 hidden h-64 rounded-lg shadow-lg md:block"
                        alt=""
                    />
                    <div className="max-w-2xl space-y-3">
                        <div className="flex items-center gap-2">
                            <span className="rounded bg-red-600 px-2 py-1 text-xs text-white backdrop-blur-sm">
                                #{anime.rank} Ranking
                            </span>
                            <span className="rounded bg-white/20 px-2 py-1 text-xs text-white backdrop-blur-sm">
                                {anime.type}
                            </span>
                            <span
                                className={`rounded px-2 py-1 text-xs text-white backdrop-blur-sm ${
                                    anime.status === 'Currently Airing'
                                        ? 'bg-green-600'
                                        : 'bg-white/20'
                                }`}
                            >
                                {anime.status}
                            </span>
                        </div>

                        <h1 className="line-clamp-2 text-4xl leading-tight font-black tracking-tight text-white uppercase">
                            {anime.title}
                        </h1>

                        <h4 className="text-md text-white/60">
                            {anime.title_english}
                        </h4>

                        <div className="flex items-center gap-2 text-sm text-white/80">
                            {anime.score && <span>⭐ {anime.score}</span>}
                            {anime.studios?.[0] && (
                                <>
                                    <span>|</span>
                                    <span>{anime.studios[0].name}</span>
                                </>
                            )}
                            {anime.year && (
                                <>
                                    <span>|</span>
                                    <span>{anime.year}</span>
                                </>
                            )}
                            {anime.episodes && (
                                <>
                                    <span>|</span>
                                    <span>{anime.episodes} episodes</span>
                                </>
                            )}
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {anime.genres?.map((g) => (
                                <span
                                    key={g.name}
                                    className="rounded-full border border-white/40 px-3 py-1 text-xs text-white"
                                >
                                    {g.name}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="absolute right-0 bottom-0 left-0 h-64 bg-gradient-to-t from-background to-transparent" />
        </div>
    );
}
