import { Book } from "../model/book.model";

export class GetBookDto{
  id: string;

  title: string;

  subtitle?: string;

  authors?: string[];

  publisher?: string;

  publishedDate?: string;

  description?: string;

  isbn13?: string;

  isbn10?: string;

  pageCount?: number;

  categories?: string[];

  averageRating?: number;

  ratingsCount?: number;

  language?: string;

  thumbnail?: string;

  infoLink?: string;

  previewLink?: string;
  
  book?: Book | null
}