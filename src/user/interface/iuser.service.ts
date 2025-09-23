import { FindOptionsOrderValue } from "typeorm";
import { GetUserDto } from "../dto/get-user.dto";
import { UpdateUserDto } from "../dto/update-user.dto";
import { PageDto } from "../dto/page.dto";

export interface IUserService{
  getUserById(id: string): Promise<GetUserDto>
  getUserByEmail(email: string): Promise<GetUserDto>,
  getAllUsers(dto: PageDto): Promise<{ data: GetUserDto[]; total: number }>,
  deleteUserById(id: string): Promise<string>,
  updateUserById(id: string, dto: UpdateUserDto): Promise<GetUserDto>
}