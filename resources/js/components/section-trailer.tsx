import TextHead from '@/components/text-head';

import { Play } from 'lucide-react';

export default function Trailer({ trailer }: { trailer: string }) {
    return (
        <>
            <TextHead
                icon={<Play strokeWidth={3} size={16} />}
                title="Trailer"
            />

            <div>
                <iframe
                    src={trailer}
                    className="aspect-video w-full rounded-lg"
                    allowFullScreen
                />
            </div>
        </>
    );
}
