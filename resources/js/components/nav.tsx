import { AnimatedThemeToggler } from '@/components/ui/animated-theme-toggler';

export default function Nav() {
    return (
        <div className="fixed z-50 w-full border-b bg-background/60 backdrop-blur-lg">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
                <h1>AniDrei.</h1>

                <AnimatedThemeToggler />
            </div>
        </div>
    );
}
