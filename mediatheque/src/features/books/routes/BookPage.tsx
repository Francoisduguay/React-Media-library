import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router";
import { bookQueries } from "../api/queries";
import { Availability } from "../components/Availability";
import { GenreBadge } from "../components/GenreBadge";

export function BookPage() {
  const { bookId = "" } = useParams();
  const { data: book } = useSuspenseQuery(bookQueries.detail(bookId));

  return (
    <article className="grid justify-items-start gap-3 p-6">
      <Link to="/catalogue" className="underline">
        &lt;- Retour au catalogue
      </Link>
      <h1 className="text-2xl font-bold">{book.title}</h1>
      <GenreBadge genre={book.genre} />
      <p>
        {book.author}, {book.year}
      </p>
      <Availability book={book} />
    </article>
  );
}
