import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Music, Play } from 'lucide-react';

export default function ThemeSongs({ songs }: { songs: any }) {
    return (
        <section>
            <Card>
                <CardHeader className="flex items-center gap-2">
                    <Music size={16} />
                    Theme Songs
                </CardHeader>

                <CardContent className="space-y-4 text-xs text-muted-foreground">
                    <div>
                        <span>Opening</span>
                        <div className="mt-2 space-y-2">
                            {songs.openings.map((opening: string) => (
                                <div className="rounded-lg bg-muted p-3 transition duration-300 hover:bg-red-900">
                                    <p className="flex gap-2">
                                        <Play size={14} />
                                        {opening}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <span>Ending</span>
                        <div className="mt-2 space-y-2">
                            {songs.endings.map((ending: string) => (
                                <div className="rounded-lg bg-muted p-3 transition duration-300 hover:bg-red-900">
                                    <p className="flex gap-2">
                                        <Play size={14} />
                                        {ending}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </section>
    );
}
