import { Injectable } from '@nestjs/common';
import { IBookService } from './interfaces/ibook.service';
import { GetBookDto } from './dto/get-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Book } from './model/book.model';
import { In, Repository } from 'typeorm';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import convertDataToDto from './factories/book.factory';

@Injectable()
export class BookService implements IBookService {
  baseUrl: string | undefined  = process.env.BOOK_EXTERNAL_API_URL

  constructor(
    @InjectRepository(Book)
    private bookRepository: Repository<Book>,
    private readonly httpService: HttpService
  ){}

  async findBook(query: string): Promise<GetBookDto[]> {
    const response = await firstValueFrom(
      this.httpService.get(`${this.baseUrl}${query}`)
    );

    const items = response.data.items || [];

    const ids = items.map((item: any) => item.id);

    const existingBooks = await this.bookRepository.findBy({
      bookId: In(ids),
    });

    const existingBooksMap = new Map(
      existingBooks.map(b => [String(b.bookId), b])
    );

    const responseToDto: GetBookDto[] = convertDataToDto(items, existingBooksMap);

    return responseToDto;
  }


  async getBookById(bookId: string): Promise<GetBookDto> {
    throw new Error('Method not implemented.');
  }

  async favoriteBook(updateDto: UpdateBookDto): Promise<GetBookDto> {
    throw new Error('Method not implemented.');
  }

  async borrowBook(updateDto: UpdateBookDto): Promise<GetBookDto> {
    throw new Error('Method not implemented.');
  }

  async returnBook(updateDto: UpdateBookDto): Promise<GetBookDto> {
    throw new Error('Method not implemented.');
  }

  async reserveBook(updateDto: UpdateBookDto): Promise<GetBookDto> {
    throw new Error('Method not implemented.');
  }

  async updateReadingStatus(updateDto: UpdateBookDto & { readingStatus: 'reading' | 'completed' | 'wishlist'; }): Promise<GetBookDto> {
    throw new Error('Method not implemented.');
  }

  async getUserHistory(userId: string): Promise<GetBookDto[]> {
    throw new Error('Method not implemented.');
  }

  async getWishlist(userId: string): Promise<GetBookDto[]> {
    throw new Error('Method not implemented.');
  }
}
