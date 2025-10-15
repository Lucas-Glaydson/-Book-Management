import { Body, Controller, Get, Param, Patch, Put, Query, UseGuards } from '@nestjs/common';
import { BookService } from './book.service';
import { ApiBearerAuth, ApiBody, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/auth/auth.guard';
import { FavoriteBookDto } from './dto/favorite.dto';
import { ReserveBookDto } from './dto/reserve.dto';

@ApiBearerAuth('JWT-auth')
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

  @Get()
  @ApiQuery({
    name: 'query',
    type: String,
    description: 'Termo de busca para os livros',
    required: true,
  })
  @ApiQuery({
    name: 'userEmail',
    type: String,
    description: 'E-mail do usuário para filtrar os livros associados',
    required: true,
  })
  async findBookByUserEmail(
    @Query('query') query: string,
    @Query('userEmail') userEmail: string,
  ) {
    return this.bookService.findBookByUserEmail(query, userEmail);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('/favorite')
  async favoriteBook(@Body() favoriteDto: FavoriteBookDto){
    return this.bookService.favoriteBook(favoriteDto);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('/reserve')
  async reserveBook(@Body() reserveDto: ReserveBookDto){
    return this.bookService.favoriteBook(reserveDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get('/reserve/:email')
  async getReserveListByEmail(@Param('email') email: string){
    return this.bookService.getReserveListByEmail(email);
  }

  @UseGuards(JwtAuthGuard)
  @Get('favorites/:email')
  async getWishlist(@Param('email') email: string){
    return this.bookService.getWishlist(email);
  }
}
