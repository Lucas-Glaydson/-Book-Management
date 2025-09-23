import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsEnum, IsOptional, IsString, MinLength } from "class-validator";
import { UserRole } from "../enum/role.enum";

export class UpdateUserDto{
    @ApiProperty()
    @IsString()
    @IsOptional()
    firstName?: string;
  
    @ApiProperty()
    @IsString()
    @IsOptional()
    lastName?: string;
  
    @ApiProperty()
    @IsEmail()
    @IsOptional()
    email?: string;
  
    @ApiProperty()
    @IsString()
    @MinLength(6)
    @IsOptional()
    password?: string;
  
    @ApiProperty({required: false, enum: UserRole, default: UserRole.USER})
    @IsOptional()
    @IsEnum(UserRole)
    role?: UserRole;
}