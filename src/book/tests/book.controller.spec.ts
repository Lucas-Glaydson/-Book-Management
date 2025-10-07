import { Test, TestingModule } from '@nestjs/testing';
import { BookController } from '../book.controller';
import { BookService } from '../book.service';
import { UpdateBookDto } from '../dto/update-book.dto';

describe('BookController', () => {
  let controller: BookController;
  let service: BookService;

  // Mocks do serviço
  const mockBookService = {
    findBook: jest.fn(),
    getBookById: jest.fn(),
    updateBook: jest.fn(),
    getWishlist: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BookController],
      providers: [
        { provide: BookService, useValue: mockBookService },
      ],
    }).compile();

    controller = module.get<BookController>(BookController);
    service = module.get<BookService>(BookService);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findBook', () => {
    it('should call bookService.findBook and return the result', async () => {
      const mockResult = [{ id: '1', title: 'Livro teste' }];
      service.findBook = jest.fn().mockResolvedValue(mockResult);

      const response = await controller.findBook('titulo');
      expect(service.findBook).toHaveBeenCalledWith('titulo');
      expect(response).toEqual(mockResult);
    });
  });

  describe('getBookById', () => {
    it('should call bookService.getBookById and return result', async () => {
      const mockBook = { id: '1', title: 'Livro Detalhe' };
      service.getBookById = jest.fn().mockResolvedValue(mockBook);

      const response = await controller.getBookById('1');
      expect(service.getBookById).toHaveBeenCalledWith('1');
      expect(response).toEqual(mockBook);
    });
  });

  describe('favoriteBook', () => {
    it('should call bookService.updateBook and return result', async () => {
      const dto: UpdateBookDto = { bookId: '3', userId: 'u1', isFavorite: true } as any;
      const returned = { id: '3', title: 'Favorito' };
      service.updateBook = jest.fn().mockResolvedValue(returned);

      const result = await controller.favoriteBook(dto);
      expect(service.updateBook).toHaveBeenCalledWith(dto);
      expect(result).toEqual(returned);
    });
  });

  describe('getWishlist', () => {
    it('should call bookService.getWishlist and return result', async () => {
      const wishlist = [{ id: '11', title: 'Wishlist Book' }];
      service.getWishlist = jest.fn().mockResolvedValue(wishlist);

      const result = await controller.getWishlist('user1');
      expect(service.getWishlist).toHaveBeenCalledWith('user1');
      expect(result).toEqual(wishlist);
    });
  });
});
