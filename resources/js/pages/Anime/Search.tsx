import AppLayout from '@/Layouts/AppLayout';

import AnimeCard from '@/components/anime-card';
import PagePagination from '@/components/pagination';
import AnimeTypeFilter from '@/components/anime-type-filter';

type Pagination = {
    current_page: number;
    has_next_page: boolean;
    last_visible_page: number;
};

export default function Search({
    pagination,
    searchedAnimes,
    search,
    activeType,
}: {
    pagination: Pagination;
    searchedAnimes: any;
    search: string;
    activeType: string;
}) {
    return (
        <main className="mx-auto mt-4 max-w-7xl space-y-8 p-6">
            <h1>Results for: {search}</h1>
            <p>{searchedAnimes.length}</p>

            <AnimeTypeFilter
                activeType={activeType}
                routeName="anime.page.search"
                search={search}
            />

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
                {searchedAnimes.map((anime: any) => (
                    <AnimeCard key={anime.mal_id} anime={anime} />
                ))}
            </div>

            <PagePagination
                search={search}
                pagination={pagination}
                routeName="anime.page.search"
                activeType={activeType}
            />
        </main>
    );
}

Search.layout = (page: any) => <AppLayout>{page}</AppLayout>;
