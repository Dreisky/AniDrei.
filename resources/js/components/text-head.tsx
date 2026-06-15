export default function TextHead({
    icon,
    title,
}: {
    icon: any;
    title: string;
}) {
    return (
        <div className="mb-4 flex items-center gap-2">
            <span className="h-5 w-1 rounded bg-red-500"></span>
            {icon}
            <h1 className="text-2xl font-bold capitalize">{title}</h1>
        </div>
    );
}
