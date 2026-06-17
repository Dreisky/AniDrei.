import Nav from '@/components/nav';
import Footer from '@/components/footer';

export default function AppLayout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            <Nav />

            <div className="py-[48px]">{children}</div>

            <Footer />
        </div>
    );
}
