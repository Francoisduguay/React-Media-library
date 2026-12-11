// Valide les livres d'un fichier json-server : node scripts/check-db.ts [fichier]
import { readFileSync } from "node:fs";
import { z } from "zod";
import { BookSchema } from "../src/features/books/api/schemas.ts";

const file = process.argv[2] ?? "db.json";
const { books } = JSON.parse(readFileSync(file, "utf8")) as { books: unknown[] };

let refused = 0;
books.forEach((book, index) => {
  const result = BookSchema.safeParse(book);
  if (!result.success) {
    refused++;
    console.log(`Livre n°${index + 1} refusé :\n${z.prettifyError(result.error)}\n`);
  }
});

console.log(`${file} : ${books.length - refused} livres valides, ${refused} refusé(s).`);
process.exitCode = refused ? 1 : 0;
