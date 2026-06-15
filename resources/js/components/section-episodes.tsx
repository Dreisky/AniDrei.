import TextHead from '@/components/text-head';
import { Card, CardContent } from '@/components/ui/card';

import { Users } from 'lucide-react';

export default function Episodes({ episodes }: { episodes: any }) {
    return (
        <section>
            <TextHead
                icon={<Users strokeWidth={3} size={18} />}
                title="Episodes"
            />

            <div className="grid gap-4 md:grid-cols-2">
                {episodes.map((episode: any) => (
                    <Card>
                        <CardContent></CardContent>
                    </Card>
                ))}
            </div>
        </section>
    );
}
