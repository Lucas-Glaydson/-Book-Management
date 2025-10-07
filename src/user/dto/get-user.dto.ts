import { UserRole } from "../enum/role.enum";

export class GetUserDto{
  id: string
  firstName: string;
  lastName: string;
  email: string;
  lastLogin?: Date;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}