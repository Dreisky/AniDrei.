import { Button } from '@/components/ui/button';
import { route as ziggyRoute } from 'ziggy-js';
import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type Pagination = {
    current_page: number;
    has_next_page: boolean;
    last_visible_page: number;
};

export default function PagePagination({
    pagination,
    routeName,
    activeType,
    search,
}: {
    pagination: Pagination;
    routeName: string;
    activeType?: string;
    search?: string;
}) {
    const buildHref = (page: number) => {
        const params: Record<string, string | number> = { page };

        if (activeType && activeType !== 'all') {
            params.type = activeType;
        }

        if (search) {
            params.search = search;
        }

        return ziggyRoute(routeName, params);
    };

    return (
        <div className="flex items-center justify-center gap-8">
            {pagination.current_page > 1 ? (
                <Link href={buildHref(pagination.current_page - 1)}>
                    <Button variant="ghost">
                        <ChevronLeft />
                        Previous
                    </Button>
                </Link>
            ) : (
                <Button variant="ghost" disabled>
                    <ChevronLeft /> Previous
                </Button>
            )}

            <span className="mx-4 text-sm text-muted-foreground">
                Page {pagination.current_page} of {pagination.last_visible_page}
            </span>

            {pagination.has_next_page ? (
                <Link href={buildHref(pagination.current_page + 1)}>
                    <Button variant="ghost">
                        Next <ChevronRight />
                    </Button>
                </Link>
            ) : (
                <Button variant="ghost" disabled>
                    Next
                    <ChevronRight />
                </Button>
            )}
        </div>
    );
}
