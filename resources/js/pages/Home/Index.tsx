export default function Index({ topAnime }: { topAnime: any[] }) {
    return (
        <>
            <h1 className="mb-4 text-xl">AniDrei.</h1>

            <h1 className="mb-4">Top Anime's</h1>
            <div className="grid grid-cols-6 gap-4">
                {topAnime.map((top, index) => (
                    <div
                        key={index}
                        className="mb-4 rounded border bg-indigo-500 p-6 text-white"
                    >
                        <img src={top.images.jpg.image_url} alt="" />
                        <p>{top.title}</p>
                        <p>{top.title_english}</p>
                        <p>{top.status}</p>
                    </div>
                ))}
            </div>
        </>
    );
}
