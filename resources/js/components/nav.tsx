import { AnimatedThemeToggler } from '@/components/ui/animated-theme-toggler';

import { Link } from '@inertiajs/react';

export default function Nav() {
    return (
        <div className="fixed z-50 w-full border-b bg-background/60 backdrop-blur-lg">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
                <Link href="/">
                    <h1 className="text-xl font-bold">AniDrei.</h1>
                </Link>

                <AnimatedThemeToggler />
            </div>
        </div>
    );
}
