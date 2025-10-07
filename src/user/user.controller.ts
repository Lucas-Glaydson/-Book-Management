import { Body, Controller, Delete, Get, HttpCode, Param, Put, Query, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { ApiBearerAuth, ApiNoContentResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { PageDto } from './dto/page.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from 'src/auth/auth.guard';

@ApiBearerAuth('JWT-auth')
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  @ApiOperation({ summary: 'Find an user with it id.' })
  @ApiOkResponse({ description: 'User found!' })
  @ApiNotFoundResponse({ description: 'User with id 31 not found.'})
  @HttpCode(200)
  async getUserById(@Param('id') id: string){
    return this.userService.getUserById(id);
  }

  @Get('email/:email')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Find an user with it email.' })
  @ApiOkResponse({ description: 'User found!' })
  @ApiNotFoundResponse({ description: 'User with email teste@example.com not found.'})
  @HttpCode(200)
  async getUserByEmail(@Param('email') email: string){
    return this.userService.getUserByEmail(email);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Find all users with pages.' })
  @ApiOkResponse({ description: 'Users found!'})
  @HttpCode(200)
  async getAllUsers(@Query() page?: PageDto){
    return this.userService.getAllUsers(page);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Delete an user by id.' })
  @ApiNoContentResponse({ description: 'User with ID 123 was successfully deleted'})
  @ApiNotFoundResponse({ description: 'User with ID 123 not found.'})
  @HttpCode(204)
  async deleteUserById(@Param('id') id: string){
    return this.userService.deleteUserById(id);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @ApiOkResponse({ description: 'Users updated!'})
  @ApiOperation({ summary: 'Update an user by id.' })
  @ApiNotFoundResponse({ description: 'User with ID 123 not found.'})
  async updateUserById(@Param('id') id: string, @Body() dto: UpdateUserDto){
    return this.userService.updateUserById(id, dto);
  }
}
