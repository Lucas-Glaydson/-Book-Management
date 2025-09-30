import { Controller, Get, Query } from '@nestjs/common';
import { BookService } from './book.service';
import { ApiQuery } from '@nestjs/swagger';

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
    console.log(query)
    return this.bookService.findBook(query);
  }
}
