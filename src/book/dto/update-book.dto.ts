export class UpdateBookDto{
  bookId?: string;
  userId?: string;
  isFavorite?: boolean
  status?: "available" | "borrowed" | "reserved";
  readingStatus?: "reading" | "completed" | "wishlist"
}