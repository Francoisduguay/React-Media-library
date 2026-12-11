import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import { bookQueries } from "../api/queries";
import { BookGrid } from "../components/BookGrid";
import { CatalogFilters, type SearchChanges } from "../components/CatalogFilters";
import { ErrorView } from "@/shared/ui/ErrorView";
import { Pagination } from "../components/Pagination";
import { Panel } from "@/shared/ui/Panel";
import { Spinner } from "@/shared/ui/Spinner";
import { DEFAULT_PARAMS, parseCatalogSearch } from "../search";

export function CatalogPage() {
  const [params, setParams] = useSearchParams();
  const search = parseCatalogSearch(params);
  const query = useQuery(bookQueries.list(search));

  function changeSearch(changes: SearchChanges, { replace = false } = {}) {
    setParams(
      (prev) => {
        for (const [key, value] of Object.entries(changes)) {
          if (value === undefined || value === "" || value === DEFAULT_PARAMS[key]) prev.delete(key);
          else prev.set(key, value);
        }
        return prev;
      },
      { replace },
    );
  }

  return (
    <Panel title="Catalogue">
      {/* Le champ affiche la saisie brute : search.q est trimé, il effacerait l'espace en cours de frappe. */}
      <CatalogFilters search={{ ...search, q: params.get("q") ?? "" }} onChange={changeSearch} />
      {query.isPending && <Spinner />}
      {query.isError && <ErrorView error={query.error} onRetry={() => query.refetch()} />}
      {query.isSuccess && (
        <div className={query.isPlaceholderData ? "grid gap-4 opacity-50" : "grid gap-4"}>
          <p>
            {query.data.items} livre{query.data.items > 1 ? "s" : ""}
          </p>
          <BookGrid books={query.data.data} />
          <Pagination
            page={search.page}
            pages={query.data.pages}
            onChange={(page) => changeSearch({ page: String(page) })}
          />
        </div>
      )}
    </Panel>
  );
}
