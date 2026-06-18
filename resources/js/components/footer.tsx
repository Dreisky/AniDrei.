import { IconBrandGithubFilled } from '@tabler/icons-react';

export default function Footer() {
    return (
        <footer className="w-full border-t">
            <div className="mx-auto flex max-w-7xl items-center justify-between p-3 text-xs">
                <p className="w-64">Powered By Jikan API</p>
                <p>© 2026 Sorai. All rights reserved.</p>
                <p className="hidden w-64 justify-end md:flex">
                    <IconBrandGithubFilled size={18} />
                </p>
            </div>
        </footer>
    );
}
