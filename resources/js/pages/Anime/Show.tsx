import AppLayout from '@/Layouts/AppLayout';

export default function Show({ anime }: { anime: any }) {
    return (
        <div>
            <p>{anime.title}</p>
        </div>
    );
}

Show.layout = (page: any) => <AppLayout>{page}</AppLayout>;
