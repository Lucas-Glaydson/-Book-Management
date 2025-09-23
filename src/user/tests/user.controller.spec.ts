import { Test, TestingModule } from '@nestjs/testing';
import { UserController } from '../user.controller';
import { UserService } from '../user.service';
import { GetUserDto } from '../dto/get-user.dto';
import { UserRole } from '../enum/role.enum';
import { PageDto } from '../dto/page.dto';

describe('UserController', () => {
  let userController: UserController;
  let userService: UserService

  const mockUserService = {
    getUserById: jest.fn(),
    getUserByEmail: jest.fn(),
    getAllUsers: jest.fn(),
    deleteUserById: jest.fn(),
    updateUserById: jest.fn()
  }

  const id = "1";
  const email = "teste@example.com"
  
  const expectedResult: GetUserDto = {
    id: "1",
    firstName: "Lucas",
    lastName: 'Test',
    email: "teste@example.com",
    role: UserRole.USER,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserController],
      providers: [{ provide: UserService, useValue: mockUserService}],
    }).compile();

    userController = module.get<UserController>(UserController);
    userService = module.get<UserService>(UserService);

    jest.clearAllMocks();
  });

  describe('test get user by id', () => {
    it('should return user by id', async () => {
      mockUserService.getUserById.mockResolvedValue(expectedResult);
  
      const result = await userController.getUserById(id);
  
      expect(userService.getUserById).toHaveBeenCalledTimes(1);
      expect(userService.getUserById).toHaveBeenCalledWith(id);
      expect(result).toEqual(expectedResult);
    });
  })

  describe('test get user by email', () => {
    it('should return user by email', async () => {
      mockUserService.getUserByEmail.mockResolvedValue(expectedResult);

      const result = await userController.getUserByEmail(email);
      
      expect(userService.getUserByEmail).toHaveBeenCalledTimes(1);
      expect(userService.getUserByEmail).toHaveBeenCalledWith(email);
      expect(result).toEqual(expectedResult);
    })
  })

  describe('test if get all users', () => {
    it('should return an user list', async () => {

      const users = [expectedResult];
      const total = users.length;

      const pageDto: PageDto = { page: 1, limit: 10, setOrder: 'DESC' };

      mockUserService.getAllUsers.mockResolvedValue({
        data: users,
        total,
      });

      const response = await userController.getAllUsers(pageDto);

      expect(response).toEqual({
        data: users,
        total,
      });
    })

    it('should return an user list without params', async () => {

      const users = [expectedResult];
      const total = users.length;


      mockUserService.getAllUsers.mockResolvedValue({
        data: users,
        total,
      });

      const response = await userController.getAllUsers();

      expect(response).toEqual({
        data: users,
        total,
      });
    })
  })


  

});


