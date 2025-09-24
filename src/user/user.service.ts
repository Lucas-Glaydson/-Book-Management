import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './model/user';
import { FindOptionsOrderValue, Repository } from 'typeorm';
import { GetUserDto } from './dto/get-user.dto';
import { IUserService } from './interface/iuser.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { PageDto } from './dto/page.dto';

@Injectable()
export class UserService implements IUserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>
  ){}

  async getUserById(id: string): Promise<GetUserDto>{
    const user =  await this.userRepository.findOne(
      {where: {id: id}}
    )

    if(!user){
       throw new NotFoundException(`User with id ${id} not found`);
    }

    const result: GetUserDto = { ...user }
    
    return result;
  }

  async getUserByEmail(email: string): Promise<GetUserDto> {
    const user =  await this.userRepository.findOne(
      {where: {email: email}}
    )

    if(!user){
       throw new NotFoundException(`User with email ${email} not found`);
    }

    const result: GetUserDto = { ...user }
    
    return result;
  }

  async getAllUsers(dto: PageDto = {page: 1, limit: 10, setOrder: 'DESC'}): Promise<{ data: GetUserDto[];  total: number }> {

    const page = dto?.page ?? 1;
    const limit = dto?.limit ?? 10;
    const skip = (page - 1) * limit;
    const order = dto?.setOrder || 'DESC';

    const [users, total] = await this.userRepository.findAndCount({
      skip,
      take: dto.limit,
      order: { createdAt: order },
    });

    const data: GetUserDto[] = users.map((user) => ({
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      lastLogin: user.lastLogin,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    }));

    return { data, total };
  }

  async deleteUserById(id: string): Promise<string> {
    const result = await this.userRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`User with ID ${id} not found.`);
    }

    return `User with ID ${id} was successfully deleted`;
  }

  async updateUserById(id: string, dto: UpdateUserDto): Promise<GetUserDto> {
    const result = await this.userRepository.update(id, dto);

    if (result.affected === 0) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    const user = await this.userRepository.findOne({ where: { id } });

    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    const newUser: GetUserDto = {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      lastLogin: user.lastLogin,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    return newUser;
  }
}
