import { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import { AnimatedThemeToggler } from '@/components/ui/animated-theme-toggler';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { IconSearch, IconMenu2, IconX } from '@tabler/icons-react';
import { route } from 'ziggy-js';

import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';

const navLinks = [
    { label: 'Trending', href: '/trending' },
    { label: 'Seasonal', href: '/season' },
    { label: 'Popular', href: '/popular' },
    { label: 'Upcoming', href: '/upcoming' },
];

export default function Nav() {
    const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
    const [search, setSearch] = useState('');

    const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key !== 'Enter') return;

        const query = search.trim();

        if (!query) return;

        router.visit(route('anime.page.search', search));

        setSearch('');
    };

    return (
        <div className="fixed z-50 w-full border-b bg-muted/60 backdrop-blur-lg">
            <div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-4 sm:px-6">
                {mobileSearchOpen ? (
                    <div className="flex w-full items-center gap-2 sm:hidden">
                        <div className="relative flex-1">
                            <IconSearch
                                size={16}
                                className="absolute top-1/2 left-2.5 -translate-y-1/2 text-muted-foreground"
                            />
                            <Input
                                autoFocus
                                type="search"
                                placeholder="Search anime..."
                                className="w-full pl-8"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                onKeyDown={handleSearch}
                            />
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setMobileSearchOpen(false)}
                        >
                            <IconX size={20} />
                        </Button>
                    </div>
                ) : (
                    <>
                        <Link href="/" className="shrink-0">
                            <h1 className="text-xl font-bold">AniDrei.</h1>
                        </Link>

                        <div className="hidden flex-1 items-center gap-1 md:flex">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>

                        <div className="ml-auto flex items-center gap-2">
                            <div className="relative hidden sm:block">
                                <IconSearch
                                    size={16}
                                    className="absolute top-1/2 left-2.5 -translate-y-1/2 text-muted-foreground"
                                />
                                <Input
                                    type="search"
                                    placeholder="Search anime..."
                                    className="w-44 pl-8 lg:w-64"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    onKeyDown={handleSearch}
                                />
                            </div>

                            <Button
                                variant="ghost"
                                size="icon"
                                className="sm:hidden"
                                onClick={() => setMobileSearchOpen(true)}
                            >
                                <IconSearch size={20} />
                            </Button>

                            <div className="hidden sm:flex">
                                <AnimatedThemeToggler />
                            </div>

                            <Sheet>
                                <SheetTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="md:hidden"
                                    >
                                        <IconMenu2 size={20} />
                                    </Button>
                                </SheetTrigger>
                                <SheetContent side="right">
                                    <SheetHeader>
                                        <SheetTitle>Menu</SheetTitle>
                                    </SheetHeader>

                                    <nav className="flex flex-col gap-1 px-4">
                                        {navLinks.map((link) => (
                                            <Link
                                                key={link.label}
                                                href={link.href}
                                                className="rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                                            >
                                                {link.label}
                                            </Link>
                                        ))}
                                    </nav>

                                    <div className="mt-4 border-t px-4 pt-4 sm:hidden">
                                        <AnimatedThemeToggler />
                                    </div>
                                </SheetContent>
                            </Sheet>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
