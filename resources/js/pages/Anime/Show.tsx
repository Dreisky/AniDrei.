import AppLayout from '@/Layouts/AppLayout';

import HeroBanner from '@/components/show-hero-banner ';

import Synopsis from '@/components/section-synopsis';
export default function Show({ anime }: { anime: any }) {
    return (
        <>
            <HeroBanner anime={anime} />

            <main className="mx-auto w-full max-w-7xl p-6">
                <Synopsis synopsis={anime.synopsis} />
            </main>
        </>
    );
}

Show.layout = (page: any) => <AppLayout>{page}</AppLayout>;
