import AppLayout from '@/Layouts/AppLayout';

import HeroBanner from '@/components/show-hero-banner ';

import Synopsis from '@/components/section-synopsis';
import Trailer from '@/components/section-trailer';
import Characters from '@/components/section-characters';
import Episodes from '@/components/section-episodes';

export default function Show({
    anime,
    characters,
    episodes,
}: {
    anime: any;
    characters: any;
    episodes: any;
}) {
    return (
        <>
            <HeroBanner anime={anime} />

            <main className="mx-auto w-full max-w-7xl space-y-12 p-6">
                <Synopsis synopsis={anime.synopsis} />

                <Trailer trailer={anime.trailer.embed_url} />

                <Characters characters={characters} />

                <Episodes episodes={episodes} />
            </main>
        </>
    );
}

Show.layout = (page: any) => <AppLayout>{page}</AppLayout>;
