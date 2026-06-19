import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationNext,
    PaginationPrevious,
} from '@/components/ui/pagination';
import { route as ziggyRoute } from 'ziggy-js';

type Pagination = {
    current_page: number;
    has_next_page: boolean;
    last_visible_page: number;
};

export default function PagePagination({
    pagination,
    routeName,
    activeType,
}: {
    pagination: Pagination;
    routeName: string;
    activeType?: string;
}) {
    const buildHref = (page: number) => {
        const params: Record<string, string | number> = { page };

        if (activeType && activeType !== 'all') {
            params.type = activeType;
        }

        return ziggyRoute(routeName, params);
    };

    return (
        <Pagination>
            <PaginationContent>
                <PaginationItem>
                    {pagination.current_page > 1 ? (
                        <PaginationPrevious
                            href={buildHref(pagination.current_page - 1)}
                        />
                    ) : (
                        <PaginationPrevious className="pointer-events-none opacity-50" />
                    )}
                </PaginationItem>

                <span className="mx-4 text-sm text-muted-foreground">
                    Page {pagination.current_page} of{' '}
                    {pagination.last_visible_page}
                </span>

                <PaginationItem>
                    {pagination.has_next_page ? (
                        <PaginationNext
                            href={buildHref(pagination.current_page + 1)}
                        />
                    ) : (
                        <PaginationNext className="pointer-events-none cursor-not-allowed opacity-50" />
                    )}
                </PaginationItem>
            </PaginationContent>
        </Pagination>
    );
}
