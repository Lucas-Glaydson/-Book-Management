import { GetBookDto } from "../dto/get-book.dto";

export interface IBookService {
  findBook(query: string, userEmail?: string): Promise<GetBookDto[]>; 
  getBookById(bookId: string): Promise<GetBookDto>;


  getWishlist(userId: string): Promise<GetBookDto[]>;
}
