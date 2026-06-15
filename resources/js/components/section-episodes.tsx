import TextHead from '@/components/text-head';

import { Users, Star } from 'lucide-react';

export default function Episodes({ episodes }: { episodes: any }) {
    return (
        <section>
            <TextHead
                icon={<Users strokeWidth={3} size={18} />}
                title="Episodes"
            />

            {episodes.map((episode: any, i: number) => (
                <div className="group flex gap-4 border-t p-3 transition duration-300 hover:bg-muted">
                    <div className="flex h-18 w-32 items-center justify-center rounded-lg bg-muted text-2xl font-bold transition duration-300 group-hover:bg-red-600">
                        {i + 1}
                    </div>

                    <div>
                        <h4 className="text-md font-medium transition duration-300 group-hover:text-red-600">
                            {episode.title}
                        </h4>
                        <p className="text-muted-foreground">
                            {new Date(episode.aired).toLocaleDateString()}
                        </p>
                        <p className="text-muted-foreground">
                            <div className="flex items-center gap-1">
                                <Star size={16} stroke="none" fill="yellow" />
                                <p>{episode.score}</p>
                            </div>

                            {/* <span>{episode.filler ? 'Filler' : 'Canon'}</span> */}
                        </p>
                    </div>
                </div>
            ))}
        </section>
    );
}
