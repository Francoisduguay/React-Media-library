import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { HttpError } from "@/shared/api/http";
import { Field } from "@/shared/ui/Field";
import { useCreateBook } from "../api/mutations";
import { BookInputSchema, GENRE_LABELS, GENRES, type Book, type BookInput } from "../api/schemas";
import { Button } from "@/shared/ui/button";

export function BookForm({ onCreated }: { onCreated: (book: Book) => void }) {
  const createBook = useCreateBook();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<BookInput>({
    resolver: zodResolver(BookInputSchema),
    defaultValues: { genre: "roman" },
  });

  async function onSubmit(input: BookInput) {
    try {
      // await : isSubmitting reste vrai pendant tout l'appel.
      onCreated(await createBook.mutateAsync(input));
    } catch (error) {
      if (error instanceof HttpError && error.code === "isbn_taken") {
        setError("isbn", { message: "Cet ISBN est déjà au catalogue" });
      } else {
        setError("root", { message: "L'enregistrement a échoué, réessayez." });
      }
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid max-w-md gap-4">
      <Field label="Titre" error={errors.title?.message} {...register("title")} />
      <Field label="Auteur" error={errors.author?.message} {...register("author")} />
      <Field label="ISBN" inputMode="numeric" error={errors.isbn?.message} {...register("isbn")} />
      <Field label="Année" type="number" error={errors.year?.message} {...register("year", { valueAsNumber: true })} />
      <label className="grid gap-1">
        Genre
        <select className="rounded border px-2 py-1" {...register("genre")}>
          {GENRES.map((genre) => (
            <option key={genre} value={genre}>
              {GENRE_LABELS[genre]}
            </option>
          ))}
        </select>
        {errors.genre && <span className="text-sm text-red-700">{errors.genre.message}</span>}
      </label>
      {errors.root && (
        <p role="alert" className="text-red-700">
          {errors.root.message}
        </p>
      )}
      <Button type="submit" className="justify-self-start" disabled={isSubmitting}>
        {isSubmitting ? "Enregistrement…" : "Ajouter"}
      </Button>
    </form>
  );
}
