import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/user/model/user';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';
import { IAuthService } from './interface/iauth.service';
import { LoginDTO } from './dto/login.dto';

@Injectable()
export class AuthService implements IAuthService {
  constructor(
      @InjectRepository(User)
      private userRespository: Repository<User>
    ){}

  login(loginDTO: LoginDTO): Promise<string> {
    throw new Error('Method not implemented.');
  }
  
  async register(createUserDto: CreateUserDto): Promise<User>{
    if(await this.userRespository.findOne(
      {where: {email: createUserDto.email}}
    )) {
      throw  new ConflictException('E-mail already exists.');;
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHashed  = await bcrypt.hash(createUserDto.password, salt)

    const user = this.userRespository.create(createUserDto);
    user.passwordHashed = passwordHashed

    return this.userRespository.save(user)
  }
}
