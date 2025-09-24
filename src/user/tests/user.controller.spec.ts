import { Test, TestingModule } from '@nestjs/testing';
import { UserController } from '../user.controller';
import { UserService } from '../user.service';
import { GetUserDto } from '../dto/get-user.dto';
import { UserRole } from '../enum/role.enum';
import { PageDto } from '../dto/page.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { NotFoundException } from '@nestjs/common';

describe('UserController', () => {
  let userController: UserController;
  let userService: UserService;

  const mockUserService = {
    getUserById: jest.fn(),
    getUserByEmail: jest.fn(),
    getAllUsers: jest.fn(),
    deleteUserById: jest.fn(),
    updateUserById: jest.fn()
  };

  const id = "1";
  const email = "teste@example.com";
  
  const expectedResult: GetUserDto = {
    id: "1",
    firstName: "Lucas",
    lastName: 'Test',
    email: "teste@example.com",
    role: UserRole.USER,
    lastLogin: new Date(),
    createdAt: new Date(),
    updatedAt: new Date()
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserController],
      providers: [{ provide: UserService, useValue: mockUserService }],
    }).compile();

    userController = module.get<UserController>(UserController);
    userService = module.get<UserService>(UserService);

  });

  describe('test get user by id', () => {
    it('should return user by id', async () => {
      mockUserService.getUserById.mockResolvedValue(expectedResult);
  
      const result = await userController.getUserById(id);
  
      expect(userService.getUserById).toHaveBeenCalledTimes(1);
      expect(userService.getUserById).toHaveBeenCalledWith(id);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('test get user by email', () => {
    it('should return user by email', async () => {
      mockUserService.getUserByEmail.mockResolvedValue(expectedResult);

      const result = await userController.getUserByEmail(email);
      
      expect(userService.getUserByEmail).toHaveBeenCalledTimes(1);
      expect(userService.getUserByEmail).toHaveBeenCalledWith(email);
      expect(result).toEqual(expectedResult);
    });
  });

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
    });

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
    });
  });

  describe('test update user by id', () => {
    it('should update user by id', async () => {
      const updateDto: UpdateUserDto = {
        firstName: "Lucas Updated",
        lastName: "Test Updated"
      };

      const updatedUser = {
        ...expectedResult,
        firstName: updateDto.firstName,
        lastName: updateDto.lastName,
        updatedAt: new Date()
      };

      mockUserService.updateUserById.mockResolvedValue(updatedUser);

      const result = await userController.updateUserById(id, updateDto);

      expect(userService.updateUserById).toHaveBeenCalledTimes(1);
      expect(userService.updateUserById).toHaveBeenCalledWith(id, updateDto);
      expect(result).toEqual(updatedUser);
    });

    it('should throw NotFoundException when updating non-existent user', async () => {
      const updateDto: UpdateUserDto = {
        firstName: "Lucas Updated",
        lastName: "Test Updated"
      };

      mockUserService.updateUserById.mockRejectedValue(
        new NotFoundException(`User with id ${id} not found`)
      );

      await expect(userController.updateUserById(id, updateDto))
        .rejects.toThrow(NotFoundException);
      
      await expect(userController.updateUserById(id, updateDto))
        .rejects.toThrow(`User with id ${id} not found`);
    });
  });

  describe('test delete user by id', () => {
    it('should delete user successfully and return success message', async () => {
      const successMessage = `User with ID ${id} was successfully deleted`;
      mockUserService.deleteUserById.mockResolvedValue(successMessage);

      const result = await userController.deleteUserById(id);

      expect(userService.deleteUserById).toHaveBeenCalledTimes(1);
      expect(userService.deleteUserById).toHaveBeenCalledWith(id);
      expect(result).toBe(successMessage);
    });

    it('should throw NotFoundException when user does not exist', async () => {
      const errorMessage = `User with ID ${id} not found.`;
      mockUserService.deleteUserById.mockRejectedValue(
        new NotFoundException(errorMessage)
      );

      await expect(userController.deleteUserById(id))
        .rejects.toThrow(NotFoundException);

      expect(userService.deleteUserById).toHaveBeenCalledTimes(1);
      expect(userService.deleteUserById).toHaveBeenCalledWith(id);
    });

    it('should call service with correct parameter for different ID', async () => {
      const differentId = "2";
      const successMessage = `User with ID ${differentId} was successfully deleted`;
      
      mockUserService.deleteUserById.mockResolvedValue(successMessage);

      const result = await userController.deleteUserById(differentId);

      expect(userService.deleteUserById).toHaveBeenCalledTimes(1);
      expect(userService.deleteUserById).toHaveBeenCalledWith(differentId);
      expect(result).toBe(successMessage);
    });

    it('should return the exact message from service', async () => {
      const exactMessage = `User with ID ${id} was successfully deleted`;
      mockUserService.deleteUserById.mockResolvedValue(exactMessage);

      const result = await userController.deleteUserById(id);

      expect(result).toBe(exactMessage);
      expect(typeof result).toBe('string');
    });
  });
});