export default function AnimePageHeading({
    icon,
    title,
    desc,
}: {
    icon: any;
    title: string;
    desc: string;
}) {
    return (
        <div className="mt-4">
            <p className="mb-4 text-sm">
                <span className="text-muted-foreground">Home</span> / {title}
            </p>

            <div className="mb-2 flex items-center gap-2">
                {icon}
                <h1 className="text-xl font-bold uppercase">{title}</h1>
            </div>

            <p className="ms-10 text-sm text-muted-foreground">{desc}</p>
        </div>
    );
}
