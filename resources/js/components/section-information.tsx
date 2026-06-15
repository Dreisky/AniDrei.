import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Pencil } from 'lucide-react';

export default function Information({ anime }: { anime: any }) {
    return (
        <section>
            <Card>
                <CardHeader className="flex items-center gap-2">
                    <Pencil size={16} />
                    Informartion
                </CardHeader>

                <CardContent className="space-y-2 text-xs text-muted-foreground">
                    <div className="flex items-center justify-between">
                        <dt>Score</dt>
                        <dd>{anime.score}/10</dd>
                    </div>
                    <div className="flex items-center justify-between">
                        <dt>Ranking</dt>
                        <dd>#{anime.rank}</dd>
                    </div>
                    <div className="flex items-center justify-between">
                        <dt>Studio</dt>
                        <dd>
                            {anime.studios
                                .map((studio: any) => studio.name)
                                .join(', ')}
                        </dd>
                    </div>
                    <div className="flex items-center justify-between">
                        <dt>Type</dt>
                        <dd>{anime.type}</dd>
                    </div>
                    <div className="flex items-center justify-between">
                        <dt>Season</dt>
                        <dd className="capitalize">{anime.season}</dd>
                    </div>
                    <div className="flex items-center justify-between">
                        <dt>Year</dt>
                        <dd>{anime.year}</dd>
                    </div>
                    <div className="flex items-center justify-between">
                        <dt>Episodes</dt>
                        <dd>{anime.episodes}</dd>
                    </div>
                    <div className="flex items-center justify-between">
                        <dt>Rating</dt>
                        <dd>{anime.status ? 'Airing' : 'Finished'}</dd>
                    </div>
                </CardContent>
            </Card>
        </section>
    );
}
