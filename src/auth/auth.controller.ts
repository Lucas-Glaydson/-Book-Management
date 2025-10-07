import { Body, Controller, Post } from '@nestjs/common';
import { ApiBadRequestResponse, ApiConflictResponse, ApiCreatedResponse, ApiOperation } from '@nestjs/swagger';
import { CreateUserDto } from './dto/create-user.dto';
import { AuthService } from './auth.service';
import { LoginDTO } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiOperation({ summary: 'Create new user' })
  @ApiCreatedResponse({ description: 'User created successfully.' })
  @ApiBadRequestResponse({ description: 'Invalid data.' })
  @ApiConflictResponse({ description: 'E-mail already exists.' })
  async register(@Body() createUserDto: CreateUserDto) {
    return await this.authService.register(createUserDto);
  }

  @Post('login')
  @ApiOperation({ summary: 'Login as an user with Bearer token' })
  @ApiCreatedResponse({ description: 'Login successfully.' })
  @ApiBadRequestResponse({ description: 'Invalid email or password.' })
  async login(@Body() loginDto: LoginDTO) {
    return await this.authService.login(loginDto);
  }
}
