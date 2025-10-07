import { GetBookDto } from "../dto/get-book.dto";
import { UpdateBookDto } from "../dto/update-book.dto";

export interface IBookService {
  findBook(query: string): Promise<GetBookDto[]>; 
  getBookById(bookId: string): Promise<GetBookDto>;

  updateBook(updateDto: UpdateBookDto): Promise<GetBookDto>;

  getWishlist(userId: string): Promise<GetBookDto[]>;
}
