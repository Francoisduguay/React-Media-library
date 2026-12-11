import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router";
import { useAuthStore } from "@/features/auth";
import { HttpError } from "@/shared/api/http";
import { formatDueIn } from "@/shared/lib/format";
import { useBorrowBook } from "../api/mutations";
import { bookQueries } from "../api/queries";
import { Availability } from "../components/Availability";
import { GenreBadge } from "../components/GenreBadge";

function borrowErrorMessage(error: Error) {
  if (error instanceof HttpError && error.code === "already_borrowed") return "Quelqu'un vient d'emprunter ce livre.";
  if (error instanceof HttpError && error.code === "loan_limit") return "Vous avez déjà 3 emprunts : rendez un livre d'abord.";
  return "L'emprunt a échoué, réessayez.";
}

export function BookPage() {
  const { bookId = "" } = useParams();
  const { data: book } = useSuspenseQuery(bookQueries.detail(bookId));
  const user = useAuthStore((state) => state.user);
  const borrow = useBorrowBook();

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

      {book.borrowedBy === null &&
        (user ? (
          <button
            type="button"
            className="rounded border px-3 py-1"
            disabled={borrow.isPending}
            onClick={() => borrow.mutate({ bookId: book.id, userId: user.id })}
          >
            {borrow.isPending ? "Emprunt…" : "Emprunter"}
          </button>
        ) : (
          <Link to={`/login?redirect=${encodeURIComponent(`/catalogue/${book.id}`)}`} className="underline">
            Se connecter pour emprunter
          </Link>
        ))}
      {user && book.borrowedBy === user.id && book.dueDate && (
        <p>Vous avez emprunté ce livre : à rendre {formatDueIn(book.dueDate)}.</p>
      )}
      {borrow.isError && (
        <p role="alert" className="text-red-700">
          {borrowErrorMessage(borrow.error)}
        </p>
      )}
    </article>
  );
}
