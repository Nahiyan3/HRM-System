
import { useMemo } from "react";

interface UseFilteredSortOptions<T> {
    data: T[];
    searchTerm: string;
    getSearchText: (item: T) => string;
    sortBy: string;
    comparators: Record<string, (a: T, b: T) => number>;
    filterFn?: (item: T) => boolean;
}

const useFilteredSort = <T,>({
    data,
    searchTerm,
    getSearchText,
    sortBy,
    comparators,
    filterFn
}: UseFilteredSortOptions<T>) => {

    const filteredAndSortedData = useMemo(() => {
        const search = searchTerm.toLowerCase();

        return data
            .filter((item) => {
                const matchesSearch = getSearchText(item)
                    .toLowerCase()
                    .includes(search);

                const matchesFilter = filterFn
                    ? filterFn(item)
                    : true;

                return matchesSearch && matchesFilter;
            })
            .sort((a, b) => {
                const comparator = comparators[sortBy];

                return comparator ? comparator(a, b) : 0;
            });

    }, [
        data,
        searchTerm,
        getSearchText,
        sortBy,
        comparators,
        filterFn
    ]);

    return filteredAndSortedData;
};

export default useFilteredSort;
