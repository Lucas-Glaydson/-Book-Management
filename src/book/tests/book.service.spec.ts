import { Test, TestingModule } from '@nestjs/testing';
import { BookService } from '../book.service';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Book } from '../model/book.model';
import { User } from 'src/user/model/user';
import { HttpService } from '@nestjs/axios';
import { of, throwError } from 'rxjs';
import { convertDataToDto, convertOneDataToDto } from '../factories/book.factory';

// Mocks dos repositórios e HttpService
const mockBookRepository = {
  findOneBy: jest.fn(),
  findBy: jest.fn(),
  save: jest.fn(),
};

const mockUserRepository = {
  findOneBy: jest.fn(),
};

const mockHttpService = {
  get: jest.fn(),
};

// Mock dos factories
jest.mock('../factories/book.factory', () => ({
  convertDataToDto: jest.fn(),
  convertOneDataToDto: jest.fn(),
}));

describe('BookService', () => {
  let service: BookService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BookService,
        { provide: getRepositoryToken(Book), useValue: mockBookRepository },
        { provide: getRepositoryToken(User), useValue: mockUserRepository },
        { provide: HttpService, useValue: mockHttpService },
      ],
    }).compile();

    service = module.get<BookService>(BookService);
    jest.clearAllMocks();
    service.baseUrl = 'http://external-api/books';
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  // -------------------- getWishlist --------------------
  describe('getWishlist', () => {
    it('should throw BadRequestException if user not found', async () => {
      mockUserRepository.findOneBy.mockResolvedValue(null);

      await expect(service.getWishlist('user@email.com')).rejects.toThrow(BadRequestException);
      expect(mockUserRepository.findOneBy).toHaveBeenCalledWith({ email: 'user@email.com' });
    });

    it('should return wishlist if user exists', async () => {
      mockUserRepository.findOneBy.mockResolvedValue({ id: '123', email: 'user@email.com' });
      mockBookRepository.findBy.mockResolvedValue([
        { bookId: '1', userId: '123', isFavorite: true },
      ]);

      const fakeDto = { id: '1', title: 'Test Book' };
      jest.spyOn(service, 'getBookById').mockResolvedValue(fakeDto as any);

      const result = await service.getWishlist('user@email.com');

      expect(result).toEqual([fakeDto]);
      expect(service.getBookById).toHaveBeenCalledWith('1');
    });

    it('should return empty array if no favorites', async () => {
      mockUserRepository.findOneBy.mockResolvedValue({ id: '123', email: 'user@email.com' });
      mockBookRepository.findBy.mockResolvedValue([]);

      const result = await service.getWishlist('user@email.com');
      expect(result).toEqual([]);
    });
  });

  // -------------------- findBook --------------------
  describe('findBook', () => {
    it('should return books from external API', async () => {
      mockHttpService.get.mockReturnValue(of({ data: { items: [{ id: '1' }] } }));
      mockBookRepository.findBy.mockResolvedValue([{ bookId: '1' }]);
      (convertDataToDto as jest.Mock).mockReturnValue([{ id: '1', title: 'Test Book' }]);

      const result = await service.findBook('test');

      expect(mockHttpService.get).toHaveBeenCalledWith('http://external-api/books?q=test');
      expect(mockBookRepository.findBy).toHaveBeenCalledWith({ bookId: expect.any(Object) });
      expect(result).toEqual([{ id: '1', title: 'Test Book' }]);
    });

    it('should return empty array if external API returns no items', async () => {
      mockHttpService.get.mockReturnValue(of({ data: { items: [] } }));
      mockBookRepository.findBy.mockResolvedValue([]);
      (convertDataToDto as jest.Mock).mockReturnValue([]);

      const result = await service.findBook('test');
      expect(result).toEqual([]);
    });
  });

  // -------------------- getBookById --------------------
  describe('getBookById', () => {
    it('should throw NotFoundException on error', async () => {
      mockHttpService.get.mockReturnValue(throwError(() => new Error('boom')));
      await expect(service.getBookById('1')).rejects.toThrow(NotFoundException);
    });

    it('should return book data', async () => {
      mockHttpService.get.mockReturnValue(of({ data: { id: '1' } }));
      mockBookRepository.findOneBy.mockResolvedValue({ bookId: '1' });
      (convertOneDataToDto as jest.Mock).mockReturnValue({ id: '1', title: 'Test Book' });

      const result = await service.getBookById('1');

      expect(mockHttpService.get).toHaveBeenCalledWith('http://external-api/books/1');
      expect(mockBookRepository.findOneBy).toHaveBeenCalledWith({ bookId: '1' });
      expect(result).toEqual({ id: '1', title: 'Test Book' });
    });
  });

  // -------------------- updateBook --------------------
  describe('updateBook', () => {
    it('should throw NotFoundException if book not found on external api', async () => {
      mockHttpService.get.mockReturnValue(throwError(() => new Error('boom')));
      await expect(service.updateBook({ bookId: '1', userEmail: 'abc@email.com' } as any)).rejects.toThrow(NotFoundException);
    });

    it('should throw BadRequestException if user does not exist for new book', async () => {
      mockBookRepository.findOneBy.mockResolvedValue(null);
      mockUserRepository.findOneBy.mockResolvedValue(null);
      mockHttpService.get.mockReturnValue(of({ data: { id: '1' } }));

      await expect(service.updateBook({ bookId: '1', userEmail: 'abc@email.com' } as any)).rejects.toThrow(BadRequestException);
      expect(mockUserRepository.findOneBy).toHaveBeenCalledWith({ email: 'abc@email.com' });
    });

    it('should save and return new book if book does not exist but user exists', async () => {
      mockBookRepository.findOneBy.mockResolvedValue(null);
      mockUserRepository.findOneBy.mockResolvedValue({ id: 'abc', email: 'abc@email.com' });
      mockHttpService.get.mockReturnValue(of({ data: { id: '1' } }));
      mockBookRepository.save.mockResolvedValue({
        bookId: '1',
        userEmail: 'abc@email.com',
        isFavorite: true,
      });

      (convertOneDataToDto as jest.Mock).mockReturnValue({ id: '1', title: 'New Book' });

      const result = await service.updateBook({
        bookId: '1',
        userEmail: 'abc@email.com',
        isFavorite: true,
      } as any);

      expect(mockBookRepository.save).toHaveBeenCalledWith({
        bookId: '1',
        userEmail: 'abc@email.com',
        isFavorite: true,
      });
      expect(result).toEqual({ id: '1', title: 'New Book' });
    });

    it('should update existing book', async () => {
      mockBookRepository.findOneBy.mockResolvedValue({
        bookId: '1',
        userEmail: 'abc@email.com',
        isFavorite: false,
      });
      mockHttpService.get.mockReturnValue(of({ data: { id: '1' } }));
      mockBookRepository.save.mockResolvedValue({
        bookId: '1',
        userEmail: 'abc@email.com',
        isFavorite: true,
      });

      (convertOneDataToDto as jest.Mock).mockReturnValue({ id: '1', title: 'Updated Book' });

      const result = await service.updateBook({
        bookId: '1',
        userEmail: 'abc@email.com',
        isFavorite: true,
      } as any);

      expect(mockBookRepository.save).toHaveBeenCalledWith({
        bookId: '1',
        userEmail: 'abc@email.com',
        isFavorite: true,
      });
      expect(result).toEqual({ id: '1', title: 'Updated Book' });
    });
  });
});
