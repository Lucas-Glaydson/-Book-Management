import { Body, Controller, Get, Param, Patch, Put, Query } from '@nestjs/common';
import { BookService } from './book.service';
import { ApiQuery } from '@nestjs/swagger';
import { UpdateBookDto } from './dto/update-book.dto';

@Controller('book')
export class BookController {
  constructor(private readonly bookService: BookService) {}

  @Get()
  @ApiQuery({
    name: 'query',
    type: String,
    description: 'Termo de busca para os livros',
    required: true,
  })
  async findBook(@Query('query') query: string){
    return this.bookService.findBook(query);
  }

  @Get('/:id')
  async getBookById(@Param('id') id: string){
    return this.bookService.getBookById(id);
  }

  @Patch('/favorite')
  async favoriteBook(@Body() book: UpdateBookDto){
    return this.bookService.updateBook(book);
  }

  @Get('favorites/:id')
  async getWishlist(@Param('id') id: string){
    return this.bookService.getWishlist(id);
  }
}
