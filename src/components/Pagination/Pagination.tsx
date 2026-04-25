import ReactPaginateModule from "react-paginate";
import type { ReactPaginateProps } from "react-paginate";
import type { ComponentType } from "react";

type ModuleWithDefault<T> = { default: T };

const ReactPaginate = (
  ReactPaginateModule as unknown as ModuleWithDefault<ComponentType<ReactPaginateProps>>
).default;

interface PaginationProps {
    pageCount: number;
    pageRangeDisplayed: number;
    marginPagesDisplayed: number;
    onPageChange: ({ selected }: { selected: number }) => void;
    forcePage: number;
    containerClassName: string;
    activeClassName: string;
    nextLabel: string;
    previousLabel: string;
}

export default function Pagination({ pageCount, pageRangeDisplayed, marginPagesDisplayed, onPageChange, forcePage, containerClassName, activeClassName, nextLabel, previousLabel }: PaginationProps) {
  return (
    <ReactPaginate
        pageCount={pageCount}
        pageRangeDisplayed={pageRangeDisplayed}
        marginPagesDisplayed={marginPagesDisplayed}
        onPageChange={({ selected }) => onPageChange({ selected })}
        forcePage={forcePage}
        containerClassName={containerClassName}
        activeClassName={activeClassName}
        nextLabel={nextLabel}
        previousLabel={previousLabel}
    />
  );
}
