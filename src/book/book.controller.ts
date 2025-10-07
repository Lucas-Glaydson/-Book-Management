import { Body, Controller, Get, Param, Patch, Put, Query, UseGuards } from '@nestjs/common';
import { BookService } from './book.service';
import { ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { UpdateBookDto } from './dto/update-book.dto';
import { JwtAuthGuard } from 'src/auth/auth.guard';

@ApiBearerAuth('JWT-auth')
@Controller('book')
export class BookController {
  constructor(private readonly bookService: BookService) {}

  @UseGuards(JwtAuthGuard)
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
  @UseGuards(JwtAuthGuard)
  async getBookById(@Param('id') id: string){
    return this.bookService.getBookById(id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('/favorite')
  async favoriteBook(@Body() book: UpdateBookDto){
    return this.bookService.updateBook(book);
  }

  @UseGuards(JwtAuthGuard)
  @Get('favorites/:id')
  async getWishlist(@Param('id') id: string){
    return this.bookService.getWishlist(id);
  }
}
