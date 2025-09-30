import { GetBookDto } from "../dto/get-book.dto";
import { UpdateBookDto } from "../dto/update-book.dto";

export interface IBookService {
  findBook(query: string): Promise<GetBookDto[]>; 
  getBookById(bookId: string): Promise<GetBookDto>;

  favoriteBook(updateDto: UpdateBookDto): Promise<GetBookDto>;

  borrowBook(updateDto: UpdateBookDto): Promise<GetBookDto>;
  returnBook(updateDto: UpdateBookDto): Promise<GetBookDto>;
  reserveBook(updateDto: UpdateBookDto): Promise<GetBookDto>;

  updateReadingStatus(
    updateDto: UpdateBookDto & { readingStatus: "reading" | "completed" | "wishlist" }
  ): Promise<GetBookDto>;

  getUserHistory(userId: string): Promise<GetBookDto[]>;

  getWishlist(userId: string): Promise<GetBookDto[]>;
}
