import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/user/model/user';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';
import { IAuthService } from './interface/iauth.service';
import { LoginDTO } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService implements IAuthService {
  constructor(
      @InjectRepository(User)
      private userRespository: Repository<User>,
      private readonly _jwtService: JwtService
    ){}
    

  async login(loginDTO: LoginDTO): Promise<{access_token: string}> {

    const user =  await this.userRespository.findOne(
      {where: {email: loginDTO.email}}
    )

    if(!user){
      throw new BadRequestException('Invalid email.')
    }

    const isValidPassword = await bcrypt.compare(loginDTO.password, user.passwordHashed)

    if(!isValidPassword){
      throw new BadRequestException('Invalid password.')
    }

    const payload = {
      sub: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
    }

    user.lastLogin = new Date()

    await this.userRespository.update(user.id, user)

    return {access_token: this._jwtService.sign(payload) } ;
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
