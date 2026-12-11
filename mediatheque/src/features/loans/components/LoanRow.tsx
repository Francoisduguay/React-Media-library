import { Link } from "react-router";
import { GenreBadge, type Book } from "@/features/books";
import { daysUntil, formatDate, formatDueIn } from "@/shared/lib/format";

type Props = {
  book: Book;
  isReturning: boolean;
  onReturn: () => void;
};

export function LoanRow({ book, isReturning, onReturn }: Props) {
  const dueDate = book.dueDate;

  return (
    <li className="flex flex-wrap items-center gap-3 rounded-xl border p-4">
      <Link to={`/catalogue/${book.id}`} className="font-medium underline">
        {book.title}
      </Link>
      <GenreBadge genre={book.genre} />
      {dueDate &&
        (daysUntil(dueDate) < 0 ? (
          <span className="text-red-700">
            En retard : {formatDueIn(dueDate)} ({formatDate(dueDate)})
          </span>
        ) : (
          <span>
            À rendre {formatDueIn(dueDate)} ({formatDate(dueDate)})
          </span>
        ))}
      <button type="button" className="ml-auto rounded border px-3 py-1" disabled={isReturning} onClick={onReturn}>
        Rendre
      </button>
    </li>
  );
}
