import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { IBookService } from './interfaces/ibook.service';
import { GetBookDto } from './dto/get-book.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Book } from './model/book.model';
import { In, Repository } from 'typeorm';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { convertDataToDto, convertOneDataToDto } from './factories/book.factory';
import { User } from 'src/user/model/user';
import { FavoriteBookDto } from './dto/favorite.dto';
import { ReserveBookDto } from './dto/reserve.dto';

@Injectable()
export class BookService implements IBookService {
  baseUrl: string | undefined  = process.env.BOOK_EXTERNAL_API_URL

  constructor(
    @InjectRepository(Book)
    private bookRepository: Repository<Book>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private readonly httpService: HttpService
  ){}

  async getWishlist(userEmail: string): Promise<GetBookDto[]> {
    const user = await this.userRepository.findOneBy({ email: userEmail });
    
    if (!user) {
      throw new BadRequestException(`User with  ${userEmail} not found.`);
    }

    const favorites = await this.bookRepository.findBy({
      userEmail,
      isFavorite: true,
    });

    const books: GetBookDto[] = [];

    for (const book of favorites) {
      const bookDto = await this.getBookById(book.bookId);
      books.push(bookDto);
    }

    return books;
  }

  async findBook(query: string): Promise<GetBookDto[]> {
    const response = await firstValueFrom(
      this.httpService.get(`${this.baseUrl}?q=${query}`)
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

  async findBookByEamil(query: string, email: string): Promise<GetBookDto[]> {
    const response = await firstValueFrom(
      this.httpService.get(`${this.baseUrl}?q=${query}`)
    );

    const items = response.data.items || [];

    const ids = items.map((item: any) => item.id);

    const existingBooks = await this.bookRepository.findBy({
      userEmail: email,
      bookId: In(ids),
    });

    const existingBooksMap = new Map(
      existingBooks.map(b => [String(b.bookId), b])
    );

    const responseToDto: GetBookDto[] = convertDataToDto(items, existingBooksMap, email);

    return responseToDto;
  }

  async getBookById(bookId: string): Promise<GetBookDto> {
    let item;

    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.baseUrl}/${bookId}`)
      );

      item = response.data;
    } catch (error) {
      throw new NotFoundException('Book not found on external api.');
    }


    const existingBooks = await this.bookRepository.findOneBy({
      bookId: bookId
    });

    const responseToDto: GetBookDto = convertOneDataToDto(item, existingBooks)

    return responseToDto;
  }

  async favoriteBook(favoriteDto: FavoriteBookDto): Promise<GetBookDto> {
    const { bookId, userEmail } = favoriteDto;

    const findBook = await firstValueFrom(
      this.httpService.get(`${this.baseUrl}/${bookId}`)
    );

    if (!findBook) {
      throw new NotFoundException("Book not found!");
    }

    const hasBookByEmail = await this.bookRepository.findOneBy({ userEmail, bookId });

    const item = findBook.data;
    let savedBook;

    if (hasBookByEmail) {
      savedBook = await this.bookRepository.save({
        ...hasBookByEmail,
        ...favoriteDto,
      });
    } else {
      const newBook = this.bookRepository.create(favoriteDto);
      savedBook = await this.bookRepository.save(newBook);
    }

    return convertOneDataToDto(item, savedBook);
  }

  async reserveBook(reserveDto: ReserveBookDto): Promise<GetBookDto> {
    const { bookId, userEmail } = reserveDto;

    const findBook = await firstValueFrom(
      this.httpService.get(`${this.baseUrl}/${bookId}`)
    );

    if (!findBook) {
      throw new NotFoundException("Book not found!");
    }

    const hasBookByEmail = await this.bookRepository.findOneBy({ userEmail, bookId });

    const item = findBook.data;
    let savedBook;

    if (hasBookByEmail) {
      savedBook = await this.bookRepository.save({
        ...hasBookByEmail,
        ...reserveDto,
      });
    } else {
      const newBook = this.bookRepository.create(reserveDto);
      savedBook = await this.bookRepository.save(newBook);
    }

    return convertOneDataToDto(item, savedBook);
  }

  async getReserveListByEmail(userEmail: string): Promise<GetBookDto[]> {
    const user = await this.userRepository.findOneBy({ email: userEmail });
    
    if (!user) {
      throw new BadRequestException(`User with  ${userEmail} not found.`);
    }

    const favorites = await this.bookRepository.findBy({
      userEmail,
      status: "reserved",
    });

    const books: GetBookDto[] = [];

    for (const book of favorites) {
      const bookDto = await this.getBookById(book.bookId);
      books.push(bookDto);
    }

    return books;
  }
}
