import Nav from '@/components/nav';

export default function AppLayout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            <Nav />

            <div className="py-[48px]">{children}</div>
        </div>
    );
}
