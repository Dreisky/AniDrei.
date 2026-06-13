import AppLayout from '@/Layouts/AppLayout';

import AnimeCard from '@/components/anime-card';

export default function Index({ topAnimes }: { topAnimes: any[] }) {
    return (
        <>
            <section className="mx-auto max-w-7xl p-6">
                <h1 className="mb-4">Top Anime's</h1>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
                    {topAnimes.map((anime) => (
                        <AnimeCard anime={anime} />
                    ))}
                </div>
            </section>
        </>
    );
}

Index.layout = (page: any) => <AppLayout>{page}</AppLayout>;
