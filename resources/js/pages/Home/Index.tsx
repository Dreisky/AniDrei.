import AppLayout from '@/Layouts/AppLayout';

export default function Index({ topAnimes }: { topAnimes: any[] }) {
    return (
        <>
            <section className="mx-auto max-w-7xl p-6">
                <h1 className="mb-4">Top Anime's</h1>
                <div className="grid grid-cols-6 gap-4">
                    {topAnimes.map((anime) => (
                        <div
                            key={anime.mal_id}
                            className="group mb-4 cursor-pointer overflow-hidden rounded-md border transition duration-300 hover:shadow-lg"
                        >
                            <div className="h-74 overflow-hidden">
                                <img
                                    src={anime.images.jpg.image_url}
                                    alt={anime.title}
                                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-2">
                                <h3 className="line-clamp-1 font-bold uppercase">
                                    {anime.title}
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                    {anime.year}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}

Index.layout = (page: any) => <AppLayout>{page}</AppLayout>;
