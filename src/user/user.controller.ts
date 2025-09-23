import { Controller, Get, Param, Query } from '@nestjs/common';
import { UserService } from './user.service';
import { ApiCreatedResponse, ApiNotFoundResponse, ApiOperation } from '@nestjs/swagger';
import { IsEmail } from 'class-validator';
import { PageDto } from './dto/page.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get(':id')
  @ApiOperation({ summary: 'Find an user with it id' })
  @ApiCreatedResponse({ description: 'User found!.' })
  @ApiNotFoundResponse({ description: 'User with id 31 not found'})
  async getUserById(@Param('id') id: string){
    return this.userService.getUserById(id);
  }

  @Get('email/:email')
  @ApiOperation({ summary: 'Find an user with it email' })
  @ApiCreatedResponse({ description: 'User found!.' })
  @ApiNotFoundResponse({ description: 'User with email teste@example.com not found'})
  async getUserByEmail(@Param('email') email: string){
    return this.userService.getUserByEmail(email);
  }

  @Get()
  @ApiOperation({ summary: 'Find all users with pages' })
  async getAllUsers(@Query() page: PageDto){
    return this.userService.getAllUsers(page);
  }
}
