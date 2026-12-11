import type { Book } from "@/domain/book";

export const SAMPLE_BOOKS: readonly Book[] = [
  {
    id: "1",
    isbn: "9782526018158",
    title: "Vingt mille lieues sous les mers",
    author: "Jules Verne",
    genre: "roman",
    year: 1870,
    borrowedBy: null,
    dueDate: null
  },
  {
    id: "3",
    isbn: "9782131860913",
    title: "Les Misérables",
    author: "Victor Hugo",
    genre: "roman",
    year: 1862,
    borrowedBy: "u3",
    dueDate: "2026-12-15"
  },
  {
    id: "7",
    isbn: "9782518190930",
    title: "Le Crime de l'Orient-Express",
    author: "Agatha Christie",
    genre: "policier",
    year: 1934,
    borrowedBy: "u3",
    dueDate: "2026-11-28"
  },
  {
    id: "11",
    isbn: "9782625276015",
    title: "Dune",
    author: "Frank Herbert",
    genre: "sf",
    year: 1965,
    borrowedBy: "u2",
    dueDate: "2026-12-09"
  },
  {
    id: "12",
    isbn: "9782895559795",
    title: "Fondation",
    author: "Isaac Asimov",
    genre: "sf",
    year: 1951,
    borrowedBy: null,
    dueDate: null
  },
  {
    id: "19",
    isbn: "9782079244028",
    title: "La Horde du Contrevent",
    author: "Alain Damasio",
    genre: "fantasy",
    year: 2004,
    borrowedBy: null,
    dueDate: null
  }
];
