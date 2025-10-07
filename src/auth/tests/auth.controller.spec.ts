import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from '../auth.controller';
import { AuthService } from '../auth.service';
import { CreateUserDto } from '../dto/create-user.dto';
import { LoginDTO } from '../dto/login.dto';

describe('AuthController', () => {
  let authController: AuthController;
  let authService: AuthService;

  const mockAuthService = {
    register: jest.fn(),
    login: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: mockAuthService,
        },
      ],
    }).compile();

    authController = module.get<AuthController>(AuthController);
    authService = module.get<AuthService>(AuthService);

    jest.clearAllMocks();
  });

  describe('register', () => {
    it('deve chamar authService.register com o DTO correto', async () => {
      const dto: CreateUserDto = {
        email: 'test@example.com',
        password: '123456',
        firstName: 'Lucas',
        lastName: 'Test',
      };

      const expectedResult = { id: 1, ...dto };

      mockAuthService.register.mockResolvedValue(expectedResult);

      const result = await authController.register(dto);

      expect(authService.register).toHaveBeenCalledTimes(1);
      expect(authService.register).toHaveBeenCalledWith(dto);
      expect(result).toEqual(expectedResult);
    });

    it('deve propagar erros vindos do authService.register', async () => {
      const dto: CreateUserDto = {
        email: 'fail@example.com',
        password: '123456',
        firstName: 'Lucas',
        lastName: 'Test',
      };

      mockAuthService.register.mockRejectedValue(new Error('E-mail already exists'));

      await expect(authController.register(dto)).rejects.toThrow('E-mail already exists');
    });
  });

  describe('login', () => {
    it('deve chamar authService.login com o DTO correto', async () => {
      const dto: LoginDTO = { email: 'test@example.com', password: '123456' };

      const expectedResult = { accessToken: 'jwt-token' };

      mockAuthService.login.mockResolvedValue(expectedResult);

      const result = await authController.login(dto);

      expect(authService.login).toHaveBeenCalledTimes(1);
      expect(authService.login).toHaveBeenCalledWith(dto);
      expect(result).toEqual(expectedResult);
    });

    it('deve propagar erros vindos do authService.login', async () => {
      const dto: LoginDTO = { email: 'test@example.com', password: 'wrongpass' };

      mockAuthService.login.mockRejectedValue(new Error('Invalid credentials'));

      await expect(authController.login(dto)).rejects.toThrow('Invalid credentials');
    });
  });
});
