import { User } from "src/user/model/user"
import { CreateUserDto } from "../dto/create-user.dto"
import { LoginDTO } from "../dto/login.dto"

export interface IAuthService{
  register(createUserDto: CreateUserDto): Promise<User>
  login(loginDTO: LoginDTO): Promise<{access_token: string}>
}