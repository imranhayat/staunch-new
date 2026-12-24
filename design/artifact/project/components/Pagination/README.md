<!-- generated -->
Pagination: Summary on the left, Previous, page numbers and Next on the right. Under 640px the summary and page numbers hide and a Page x of y status shows instead.

**Exports.** `Pagination`, `PaginationContent`, `PaginationControls`, `PaginationEllipsis`, `PaginationItem`, `PaginationLink`, `PaginationNav`, `PaginationNext`, `PaginationPrevious`, all on `window.Staunch`.

**Override hook.** `.ds-c-Pagination`. A rule under `/* Pagination */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`, `.ds-c-PaginationControls`, `.ds-c-PaginationNav`, `.ds-c-Button`, `.ds-c-ChevronLeftIcon`, `.ds-c-PaginationContent`, `.ds-c-PaginationItem`, `.ds-c-PaginationLink`, `.ds-c-PaginationEllipsis`, `.ds-c-ChevronRightIcon`.

**Source.** `app/shared/ui/pagination`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
