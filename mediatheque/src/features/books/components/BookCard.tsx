import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "react-router";
import { bookQueries } from "../api/queries";
import type { Book } from "../api/schemas";
import { Availability } from "./Availability";
import { GenreBadge } from "./GenreBadge";
import { Button } from "@/shared/ui/button";

export function BookCard({ book }: { book: Book }) {
  const [showDetails, setShowDetails] = useState(false);
  const queryClient = useQueryClient();
  // Précharge la fiche dès l'intention (survol ou focus clavier).
  const prefetch = () => queryClient.prefetchQuery(bookQueries.detail(book.id));

  return (
    <article className="grid gap-2 rounded-xl border p-4">
      <h2>{book.title}</h2>
      <div>
        <GenreBadge genre={book.genre} />
      </div>
      <p>{book.author}</p>
      <Availability book={book} />
      <Link
        to={`/catalogue/${book.id}`}
        className="justify-self-start underline"
        onMouseEnter={prefetch}
        onFocus={prefetch}
      >
        Voir la fiche
      </Link>
      <Button
        variant="link"
        className="justify-self-start px-0"
        aria-expanded={showDetails}
        onClick={() => setShowDetails(!showDetails)}
      >
        {showDetails ? "Moins d'infos" : "Plus d'infos"}
      </Button>
      {showDetails && (
        <dl className="grid grid-cols-[auto_1fr] gap-x-2 text-sm">
          <dt>Année</dt>
          <dd>{book.year}</dd>
          <dt>ISBN</dt>
          <dd>{book.isbn}</dd>
        </dl>
      )}
    </article>
  );
}
