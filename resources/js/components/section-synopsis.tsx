import { Card, CardContent, CardDescription } from '@/components/ui/card';
import TextHead from '@/components/text-head';

import { TextAlignStart } from 'lucide-react';

export default function Synopsis({ synopsis }: { synopsis: string }) {
    return (
        <section>
            <TextHead
                icon={<TextAlignStart strokeWidth={3} size={18} />}
                title="synopsis"
            />
            <Card>
                <CardContent>
                    <CardDescription className="text-justify">
                        {synopsis}
                    </CardDescription>
                </CardContent>
            </Card>
        </section>
    );
}
