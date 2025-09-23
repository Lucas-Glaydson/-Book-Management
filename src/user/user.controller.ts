import { Body, Controller, Get, Param } from '@nestjs/common';
import { UserService } from './user.service';
import { ApiBadRequestResponse, ApiConflictResponse, ApiCreatedResponse, ApiNotFoundResponse, ApiOperation } from '@nestjs/swagger';
import { GetUserDto } from './dto/get-user.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}


  @Get(':id')
  @ApiOperation({ summary: 'Find an user with it id' })
  @ApiCreatedResponse({ description: 'Login successfully.' })
  @ApiNotFoundResponse({ description: 'User with id 31 not found'})
  async getUserById(@Param() id: string){
    return this.userService.getUserById(id);
  }
}
