import AppLayout from '@/Layouts/AppLayout';

import HeroBanner from '@/components/show-hero-banner ';

export default function Show({ anime }: { anime: any }) {
    return (
        <div>
            <HeroBanner anime={anime} />
        </div>
    );
}

Show.layout = (page: any) => <AppLayout>{page}</AppLayout>;
