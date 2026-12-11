import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { bookQueries } from "@/api/queries";
import { BookGrid } from "@/components/BookGrid";
import { CatalogFilters } from "@/components/CatalogFilters";
import { ErrorView } from "@/components/ErrorView";
import { Panel } from "@/components/Panel";
import { Spinner } from "@/components/Spinner";
import { visibleBooks, type Filters } from "@/domain/filters";

export function CatalogPage() {
  const [filters, setFilters] = useState<Filters>({ q: "", genre: "tous", sort: "title" });
  const query = useQuery(bookQueries.byGenre(filters.genre));
  const books = query.data ? visibleBooks(query.data, filters) : [];

  return (
    <Panel title="Catalogue">
      <CatalogFilters
        filters={filters}
        onChange={(changes) => setFilters((previous) => ({ ...previous, ...changes }))}
      />
      {query.isPending && <Spinner />}
      {query.isError && <ErrorView error={query.error} onRetry={() => query.refetch()} />}
      {query.isSuccess && (
        <>
          <p>
            {books.length} livre{books.length > 1 ? "s" : ""}
          </p>
          <BookGrid books={books} />
        </>
      )}
    </Panel>
  );
}
