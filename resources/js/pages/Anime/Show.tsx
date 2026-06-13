import AppLayout from '@/Layouts/AppLayout';

import HeroBanner from '@/components/show-hero-banner ';

export default function Show({ anime }: { anime: any }) {
    return (
        <>
            <HeroBanner anime={anime} />
        </>
    );
}

Show.layout = (page: any) => <AppLayout>{page}</AppLayout>;
