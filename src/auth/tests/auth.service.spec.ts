import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from '../auth.service';
import { Repository } from 'typeorm';
import { User } from 'src/user/model/user';
import { getRepositoryToken } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { BadRequestException, ConflictException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UserRole } from 'src/user/enum/role.enum';
import { CreateUserDto } from '../dto/create-user.dto';

describe('AuthService', () => {
  let service: AuthService;
  let userRepository: jest.Mocked<Repository<User>>;
  let jwtService: jest.Mocked<JwtService>;

  beforeEach(async () => {
    userRepository = {
      findOne: jest.fn(),
      create: jest.fn(),
      save: jest.fn(),
    } as any;

    jwtService = {
      sign: jest.fn(),
    } as any;

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: getRepositoryToken(User), useValue: userRepository },
        { provide: JwtService, useValue: jwtService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  // ---------- LOGIN ----------
  describe('login', () => {
    const loginDTO = { email: 'test@test.com', password: '123456' };

    it('deve lançar erro se o usuário não existir', async () => {
      userRepository.findOne.mockResolvedValue(null);

      await expect(service.login(loginDTO)).rejects.toThrow(
        new BadRequestException('Invalid email.')
      );

      expect(userRepository.findOne).toHaveBeenCalledWith({
        where: { email: loginDTO.email },
      });
    });

    it('deve lançar erro se a senha for inválida', async () => {
      const user = { id: '1', email: loginDTO.email, passwordHashed: 'hash' } as User;
      userRepository.findOne.mockResolvedValue(user);

      jest.spyOn(bcrypt, 'compare').mockImplementation(async () => false);

      await expect(service.login(loginDTO)).rejects.toThrow(
        new BadRequestException('Invalid password.')
      );
    });

    it('deve retornar token jwt se o login for bem-sucedido', async () => {
      const user: User = {
        id: '1',
        email: loginDTO.email,
        passwordHashed: 'hash',
        firstName: 'John',
        lastName: 'Doe',
        role: UserRole.USER,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      userRepository.findOne.mockResolvedValue(user);
      jest.spyOn(bcrypt, 'compare').mockImplementation(async () => true);

      jwtService.sign.mockReturnValue('fake-jwt-token');

      const result = await service.login(loginDTO);

      expect(result).toBe('fake-jwt-token');
      expect(jwtService.sign).toHaveBeenCalledWith({
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        role: user.role,
      });
    });
  });

  // ---------- REGISTER ----------
  describe('register', () => {
    const createUserDto: CreateUserDto = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@test.com',
      password: '123456',
    };

    it('deve lançar erro se o email já existir', async () => {
      userRepository.findOne.mockResolvedValue({ id: '1' } as Partial<User> as User);

      await expect(service.register(createUserDto)).rejects.toThrow(
        new ConflictException('E-mail already exists.')
      );
    });

    it('deve criar e salvar o usuário se não existir email', async () => {
      userRepository.findOne.mockResolvedValue(null);

      // Criar um objeto parcial do User
      const createdUser: Partial<User> = {
        firstName: createUserDto.firstName,
        lastName: createUserDto.lastName,
        email: createUserDto.email,
        passwordHashed: 'hashed-password', // vamos sobrescrever com mock depois
      };

      userRepository.create.mockReturnValue(createdUser as User);
      userRepository.save.mockResolvedValue({ id: '1', ...createdUser } as User);

      jest.spyOn(bcrypt, 'genSalt').mockImplementation(async () => 'salt');
      jest.spyOn(bcrypt, 'hash').mockImplementation(async () => 'hashed-password');

      const result = await service.register(createUserDto);

      expect(bcrypt.genSalt).toHaveBeenCalledWith(10);
      expect(bcrypt.hash).toHaveBeenCalledWith(createUserDto.password, 'salt');
      expect(userRepository.create).toHaveBeenCalledWith(createUserDto);
      expect(userRepository.save).toHaveBeenCalledWith({
        ...createdUser,
        passwordHashed: 'hashed-password',
      });

      expect(result).toEqual({ id: '1', ...createdUser });
    });
  });
});
