import { useState, useRef } from 'react';

import { Star } from 'lucide-react';

export default function AnimeCard({ anime }: { anime: any }) {
    const [hovered, setHovered] = useState(false);
    const [showVideo, setShowVideo] = useState(false);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleMouseEnter = () => {
        setHovered(true);
        if (anime.trailer?.embed_url) {
            timerRef.current = setTimeout(() => setShowVideo(true), 300);
        }
    };

    const handleMouseLeave = () => {
        setHovered(false);
        setShowVideo(false);
        if (timerRef.current) clearTimeout(timerRef.current);
    };

    return (
        <div
            className="relative cursor-pointer overflow-hidden rounded-xl"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {/* IMAGE — scales up first, then fades out */}
            <img
                src={anime.images.jpg.image_url}
                alt={anime.title}
                className={`h-64 w-full object-cover transition-all duration-300 ${
                    hovered ? 'scale-110' : 'scale-100'
                } ${showVideo && anime.trailer?.embed_url ? 'opacity-0' : 'opacity-100'}`}
            />

            {/* VIDEO — fades in after image scales */}
            {showVideo && anime.trailer?.embed_url && (
                <iframe
                    src={`${anime.trailer.embed_url}&autoplay=1&mute=1&controls=0&showinfo=0&modestbranding=1&rel=0`}
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full scale-250"
                />
            )}

            {/* TEXT — always on top */}
            <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/100 to-transparent p-3">
                <p className="text-md line-clamp-2 leading-5 font-bold tracking-tight text-white">
                    {anime.title_english}
                </p>
                <p className="text-sm text-white/60">
                    {anime.year} · {anime.genres?.[0]?.name}
                </p>
            </div>

            {/* Ratings */}
            <div className="absolute top-0 right-0 left-0 flex w-full items-center justify-between px-3 py-2">
                {anime.score ? (
                    <div className="flex items-center gap-1 rounded-md bg-black/60 px-2 py-1 text-xs font-medium text-white">
                        <Star fill="yellow" strokeWidth={0} size={14} />
                        {anime.score}
                    </div>
                ) : (
                    <div></div>
                )}

                <div className="flex items-center gap-1 rounded-md bg-purple-600 px-2 py-1 text-xs font-medium text-white">
                    {anime.type}
                </div>
            </div>
        </div>
    );
}
