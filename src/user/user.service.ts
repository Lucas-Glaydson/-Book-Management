import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './model/user';
import { Repository } from 'typeorm';
import { GetUserDto } from './dto/get-user.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRespository: Repository<User>
  ){}


  async getUserById(id: string): Promise<GetUserDto>{
    const user =  await this.userRespository.findOne(
      {where: {id: id}}
    )

    if(!user){
       throw new NotFoundException(`User with id ${id} not found`);
    }

    const result: GetUserDto = { ...user }
    
    return result;
  }
}
