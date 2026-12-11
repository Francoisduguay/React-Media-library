import { cn } from "cn";
import { Link } from "react-router";
import { GenreBadge, type Book } from "@/features/books";
import { daysUntil, formatDate, formatDueIn } from "@/shared/lib/format";
import { Button } from "@/shared/ui/button";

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
        (() => {
          const late = daysUntil(dueDate) < 0;
          return (
            <span className={cn(late && "font-medium text-destructive")}>
              {late ? "En retard" : "À rendre"} {formatDueIn(dueDate)} ({formatDate(dueDate)})
            </span>
          );
        })()}
      <Button variant="outline" className="ml-auto" disabled={isReturning} onClick={onReturn}>
        Rendre
      </Button>
    </li>
  );
}
