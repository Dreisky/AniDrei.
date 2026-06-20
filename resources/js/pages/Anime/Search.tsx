import AppLayout from '@/Layouts/AppLayout';

import AnimeCard from '@/components/anime-card';

export default function Search({
    searchedAnimes,
    search,
}: {
    searchedAnimes: any;
    search: string;
}) {
    return (
        <main className="mx-auto mt-4 max-w-7xl space-y-8 p-6">
            <h1>Results for: {search}</h1>
            <p>{searchedAnimes.length}</p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
                {searchedAnimes.map((anime: any) => (
                    <AnimeCard anime={anime} />
                ))}
            </div>
        </main>
    );
}

Search.layout = (page: any) => <AppLayout>{page}</AppLayout>;
