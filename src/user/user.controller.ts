import { Controller, Delete, Get, HttpCode, Param, Query } from '@nestjs/common';
import { UserService } from './user.service';
import { ApiCreatedResponse, ApiNoContentResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { IsEmail } from 'class-validator';
import { PageDto } from './dto/page.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get(':id')
  @ApiOperation({ summary: 'Find an user with it id.' })
  @ApiOkResponse({ description: 'User found!' })
  @ApiNotFoundResponse({ description: 'User with id 31 not found.'})
  @HttpCode(200)
  async getUserById(@Param('id') id: string){
    return this.userService.getUserById(id);
  }

  @Get('email/:email')
  @ApiOperation({ summary: 'Find an user with it email.' })
  @ApiOkResponse({ description: 'User found!' })
  @ApiNotFoundResponse({ description: 'User with email teste@example.com not found.'})
  @HttpCode(200)
  async getUserByEmail(@Param('email') email: string){
    return this.userService.getUserByEmail(email);
  }

  @Get()
  @ApiOperation({ summary: 'Find all users with pages.' })
  @ApiOkResponse({ description: 'Users found!'})
  @HttpCode(200)
  async getAllUsers(@Query() page?: PageDto){
    return this.userService.getAllUsers(page);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an user by id.' })
  @ApiNoContentResponse({ description: 'User with ID 123 was successfully deleted'})
  @ApiNotFoundResponse({ description: 'User with ID 123 not found.'})
  @HttpCode(204)
  async deleteUserById(@Param('id') id: string){
    return this.userService.deleteUserById(id);
  }
}
