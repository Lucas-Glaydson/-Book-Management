import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from '../auth.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { User } from 'src/user/model/user';
import { BadRequestException, ConflictException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from '../dto/create-user.dto';
import { UserRole } from 'src/user/enum/role.enum';

jest.mock('bcrypt', () => ({
  compare: jest.fn(),
  genSalt: jest.fn(),
  hash: jest.fn(),
}));

describe('AuthService', () => {
  let service: AuthService;

  let userRepository: {
    findOne: jest.Mock;
    create: jest.Mock;
    save: jest.Mock;
    update: jest.Mock;
  };

  let jwtService: {
    sign: jest.Mock;
  };

  const mockUserRepository = {
    findOne: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    update: jest.fn()
  };

  const mockJwtService = {
    sign: jest.fn(),
  };

  const createUserDto: CreateUserDto = {
    email: 'john@test.com',
    password: '123456',
    firstName: 'John',
    lastName: 'Doe',
    role: UserRole.USER,
  };

  const user = {
    id: '1',
    email: 'test@example.com',
    passwordHashed: 'hashed-password',
    firstName: 'John',
    lastName: 'Doe',
    role: 'USER',
  };

  const loginDTO = {
    email: 'test@example.com',
    password: 'password123',
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: getRepositoryToken(User), useValue: mockUserRepository },
        { provide: JwtService, useValue: mockJwtService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    userRepository = module.get(getRepositoryToken(User));
    jwtService = module.get<JwtService>(JwtService) as unknown as { sign: jest.Mock };

    jest.clearAllMocks();
  });

  // ---------- LOGIN ----------
  describe('Login', () => {
    it('should throw error if password is invalid', async () => {
      userRepository.findOne.mockResolvedValue(user);
      (bcrypt.compare as jest.Mock).mockResolvedValue(false);

      await expect(service.login(loginDTO)).rejects.toThrow(
        new BadRequestException('Invalid password.'),
      );
    });

    it('should throw error if email is invalid', async () => {
      userRepository.findOne.mockResolvedValue(null);

      await expect(service.login(loginDTO)).rejects.toThrow(
        new BadRequestException('Invalid email.'),
      );
    });

    it('should return jwt token if login is successful', async () => {
      userRepository.findOne.mockResolvedValue(user);
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);
      jwtService.sign.mockReturnValue('fake-jwt-token');

      const result = await service.login(loginDTO);
      expect(result.access_token).toBe('fake-jwt-token');
    });

    it('should throw error if bcrypt.compare fails', async () => {
      userRepository.findOne.mockResolvedValue(user);
      (bcrypt.compare as jest.Mock).mockRejectedValue(new Error('bcrypt fail'));

      await expect(service.login(loginDTO)).rejects.toThrow('bcrypt fail');
    });
  });

  // ---------- REGISTER ----------
  describe('Register', () => {
    it('should throw error if email already exists', async () => {
      userRepository.findOne.mockResolvedValue(user);

      await expect(service.register(createUserDto)).rejects.toThrow(
        new ConflictException('E-mail already exists.'),
      );
    });

    it('should throw error if bcrypt.hash fails', async () => {
      userRepository.findOne.mockResolvedValue(null);
      (bcrypt.genSalt as jest.Mock).mockResolvedValue('salt');
      (bcrypt.hash as jest.Mock).mockRejectedValue(new Error('Hash failed'));

      await expect(service.register(createUserDto)).rejects.toThrow('Hash failed');
    });

    it('should create and save user if email does not exist', async () => {
      userRepository.findOne.mockResolvedValue(null);

      const createdUser = { ...createUserDto, passwordHashed: 'hashed-password' };

      userRepository.create = jest.fn().mockReturnValue(createdUser);
      userRepository.save.mockResolvedValue({ id: '1', ...createdUser });

      (bcrypt.genSalt as jest.Mock).mockResolvedValue('salt');
      (bcrypt.hash as jest.Mock).mockResolvedValue('hashed-password');

      const result = await service.register(createUserDto);

      expect(userRepository.create).toHaveBeenCalledWith(createUserDto);

      expect(userRepository.save).toHaveBeenCalledWith(createdUser);

      expect(result).toEqual({ id: '1', ...createdUser });
    });
  });
});
