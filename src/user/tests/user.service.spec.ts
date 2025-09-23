import { Test, TestingModule } from '@nestjs/testing';
import { UserService } from '../user.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from '../model/user';
import { GetUserDto } from '../dto/get-user.dto';
import { UserRole } from '../enum/role.enum';
import { NotFoundException } from '@nestjs/common';
import { PageDto } from '../dto/page.dto';

describe('UserService', () => {
  let userService: UserService;

  let userRepository: {
    findOne: jest.Mock;
    findAndCount: jest.Mock;
    delete: jest.Mock;
  };

  const mockUserRepository = {
    findOne: jest.fn(),
    findAndCount: jest.fn(),
    delete: jest.fn()
  };

  const id = "1";
  const email = "teste@example.com";

  const expectedUserResult: GetUserDto = {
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
      providers: [
        UserService,
        { provide: getRepositoryToken(User), useValue: mockUserRepository }
      ],
    }).compile();

    userService = module.get<UserService>(UserService);
    userRepository = module.get(getRepositoryToken(User))
  });

  describe('get an user by it id.', () => {
    it('should return an user by id', async () => {

      userRepository.findOne.mockResolvedValue(expectedUserResult);

      const response: GetUserDto = await userService.getUserById(id);

      expect(response).toEqual(expectedUserResult);
    });

    it('should throw error if user is not found', async () => {
      userRepository.findOne.mockResolvedValue(null);

      await expect(userService.getUserById(id)).rejects.toThrow(
        new NotFoundException(`User with id ${id} not found`)
      )
    });
  });

  describe('find an user by email', () => {
    it('should return an user by email', async () => {

      userRepository.findOne.mockResolvedValue(expectedUserResult);

      const response: GetUserDto = await userService.getUserByEmail(email);

      expect(response).toEqual(expectedUserResult);
    });

    it('should throw error if user is not found', async () => {
      userRepository.findOne.mockResolvedValue(null);

      await expect(userService.getUserByEmail(email)).rejects.toThrow(
        new NotFoundException(`User with email ${email} not found`)
      );
    });
  });

  describe('find all users', () => {
    it('should return a user list with pagination', async () => {
      const users = [expectedUserResult];
      const total = users.length;

      userRepository.findAndCount.mockResolvedValue([users, total]);

      const pageDto = { page: 1, limit: 10, setOrder: 'DESC' as const };

      const response = await userService.getAllUsers(pageDto);

      expect(response).toEqual({
        data: users,
        total,
      });

      expect(userRepository.findAndCount).toHaveBeenCalledWith({
        skip: 0,
        take: 10,
        order: { createdAt: 'DESC' },
      });
    });

    it('should return an empty array if no users exist', async () => {
      userRepository.findAndCount.mockResolvedValue([[], 0]);

      const pageDto = { page: 1, limit: 10, setOrder: 'DESC' as const };

      const response = await userService.getAllUsers(pageDto);

      expect(response).toEqual({
        data: [],
        total: 0,
      });

      expect(userRepository.findAndCount).toHaveBeenCalledWith({
        skip: 0,
        take: 10,
        order: { createdAt: 'DESC' },
      });
    });

    it('should calculate skip based on page', async () => {
      userRepository.findAndCount.mockResolvedValue([[], 0]);

      const pageDto: PageDto = { page: 3, limit: 5, setOrder: 'ASC' };

      await userService.getAllUsers(pageDto);

      expect(userRepository.findAndCount).toHaveBeenCalledWith({
        skip: 10,
        take: 5,
        order: { createdAt: 'ASC' },
      });
    });
  });

  describe('delete an user by id', () => {
    it('should delete an user by id', async () => {
      const expectedMessage = `User with ID ${id} was successfully deleted`

      userRepository.delete.mockResolvedValue(expectedMessage);

      const response: string = await userService.deleteUserById(id);

      expect(response).toEqual(expectedMessage);
    });

    it('should throw error if user is not found', async () => {
      userRepository.delete.mockResolvedValue({ affected: 0 });

      await expect(userService.deleteUserById(id)).rejects.toThrow(
        new NotFoundException(`User with ID ${id} not found.`)
      );
    });
  });


  
});
