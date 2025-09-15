import { Body, Controller, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { ApiBadRequestResponse, ApiConflictResponse, ApiCreatedResponse, ApiOperation } from '@nestjs/swagger';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

}
