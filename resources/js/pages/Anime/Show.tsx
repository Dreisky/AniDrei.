import AppLayout from '@/Layouts/AppLayout';

import HeroBanner from '@/components/show-hero-banner ';

import Synopsis from '@/components/section-synopsis';
import Trailer from '@/components/section-trailer';
export default function Show({ anime }: { anime: any }) {
    return (
        <>
            <HeroBanner anime={anime} />

            <main className="mx-auto w-full max-w-7xl space-y-12 p-6">
                <Synopsis synopsis={anime.synopsis} />
                <Trailer trailer={anime.trailer.embed_url} />
            </main>
        </>
    );
}

Show.layout = (page: any) => <AppLayout>{page}</AppLayout>;
