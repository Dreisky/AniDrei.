import AppLayout from '@/Layouts/AppLayout';

import AnimeCard from '@/components/anime-card';
import PagePagination from '@/components/pagination';
import AnimeTypeFilter from '@/components/anime-type-filter';

import { Search as IconSearch } from 'lucide-react';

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
    length,
}: {
    pagination: Pagination;
    searchedAnimes: any;
    search: string;
    activeType: string;
    length: number;
}) {
    return (
        <main className="mx-auto mt-4 max-w-7xl space-y-8 p-6">
            <div className="mt-4">
                <div className="mb-2 flex items-center gap-2">
                    <IconSearch
                        size={32}
                        strokeWidth={3}
                        className="rounded bg-blue-100 p-2 text-blue-600"
                    />
                    <h1 className="text-xl font-bold uppercase">
                        Result for "{search}"
                    </h1>
                </div>

                <p className="ms-10 text-sm text-muted-foreground">
                    {length} Results
                </p>
            </div>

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
