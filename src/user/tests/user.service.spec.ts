import { Test, TestingModule } from '@nestjs/testing';
import { UserService } from '../user.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from '../model/user';
import { GetUserDto } from '../dto/get-user.dto';
import { UserRole } from '../enum/role.enum';
import { NotFoundException } from '@nestjs/common';

describe('UserService', () => {
  let userService: UserService;

  let userRepository: {
    findOne: jest.Mock;
  };

  const mockUserRepository = {
    findOne: jest.fn(),
  };

  const id = "1";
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

  })
});
