import TextHead from '@/components/text-head';
import { Card, CardContent, CardDescription } from '@/components/ui/card';

import { Users } from 'lucide-react';

export default function Characters({ characters }: { characters: any }) {
    return (
        <section>
            <TextHead
                icon={<Users strokeWidth={3} size={18} />}
                title="Characters"
            />

            <div className="grid gap-4 md:grid-cols-2">
                {characters.map((character: any) => (
                    <Card>
                        <CardContent>
                            <div className="flex gap-4">
                                <img
                                    src={
                                        character.character.images.jpg.image_url
                                    }
                                    alt={character.character.name}
                                    className="h-14 w-14 rounded-lg object-cover"
                                />

                                <div>
                                    <h4>{character.character.name}</h4>
                                    <p>{character.role}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    );
}
