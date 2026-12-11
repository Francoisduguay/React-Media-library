import { useState } from "react";
import { BookGrid } from "@/components/BookGrid";
import { CatalogFilters } from "@/components/CatalogFilters";
import { ErrorView } from "@/components/ErrorView";
import { Panel } from "@/components/Panel";
import { Spinner } from "@/components/Spinner";
import { visibleBooks, type Filters } from "@/domain/filters";
import { useBooks } from "@/hooks/useBooks";

export default function App() {
  const [filters, setFilters] = useState<Filters>({ q: "", genre: "tous", sort: "title" });
  const { state, retry } = useBooks(filters.genre);
  const books = state.status === "success" ? visibleBooks(state.books, filters) : [];

  return (
    <Panel title="Catalogue">
      <CatalogFilters
        filters={filters}
        onChange={(changes) => setFilters((previous) => ({ ...previous, ...changes }))}
      />
      {state.status === "loading" && <Spinner />}
      {state.status === "error" && <ErrorView error={state.error} onRetry={retry} />}
      {state.status === "success" && (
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
