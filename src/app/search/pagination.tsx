import { HStack, Button } from "@chakra-ui/react";
import {useRouter} from "next/navigation";

type PaginationProps = {
    currentPage: number;
    totalPages: number;
    basePath: string;
};

export function Pagination({ currentPage, totalPages, basePath }: PaginationProps) {
    const router = useRouter()

    const getPageNumbers = (): (number | "...")[] => {
        const pages: (number | "...")[] = [];

        if (totalPages <= 5) {
            return Array.from({ length: totalPages }, (_, i) => i + 1);
        }

        pages.push(1);

        if (currentPage > 3) {
            pages.push("...");
        }

        const start = Math.max(2, currentPage - 1);
        const end = Math.min(totalPages - 1, currentPage + 1);

        for (let i = start; i <= end; i++) {
            pages.push(i);
        }

        if (currentPage < totalPages - 2) {
            pages.push("...");
        }

        pages.push(totalPages);

        return pages;
    };

    return (
        <HStack my={3} spacing={1} justify="center">
            {getPageNumbers().map((item, idx) => {
                if (item === "...") {
                    return (
                        <Button
                            key={`ellipsis-${idx}`}
                            size="sm"
                            variant="ghost"
                            isDisabled
                            _disabled={{
                                opacity: 1,
                                cursor: "default"
                            }}
                        >
                            ...
                        </Button>
                    );
                }

                const isCurrent = item === currentPage;
                const separator = basePath.includes("?") ? "&" : "?";

                return (
                    <Button
                        key={item}
                        size="sm"
                        colorScheme={isCurrent ? "teal" : "gray"}
                        variant={isCurrent ? "solid" : "outline"}
                        isDisabled={isCurrent}
                        _disabled={{
                            opacity: 1,
                            bg: "teal.500",
                            cursor: "default"
                        }}
                            onClick={() => router.push(generatePageUrl(basePath, item))}
                    >
                        {item}
                    </Button>
                );
            })}
        </HStack>
    );
}

function generatePageUrl(basePath: string, page: number): string {
    const url = new URL(basePath, "http://dummy-base"); // baseURLはダミー（相対URLのパース用）
    const params = url.searchParams;

    params.set("page", page.toString()); // page= を置き換える

    const path = url.pathname;
    const query = params.toString();

    return query ? `${path}?${query}` : path;
}