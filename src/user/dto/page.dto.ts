import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsOptional, IsIn } from "class-validator";
import { Type } from "class-transformer";

export class PageDto {
  @IsOptional()
  @Type(() => Number) // ← ADICIONE ESTA LINHA
  @ApiProperty({ 
    description: 'Represents the page number that you want to see', 
    required: false,
    default: 1,
    type: Number 
  })
  @IsNumber()
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @ApiProperty({ 
    description: 'Represents the number of users per page', 
    required: false,
    default: 10,
    type: Number 
  })
  @IsNumber()
  limit?: number = 10;
  
  @IsOptional()
  @ApiProperty({
    description: 'Represents the organization Order, can be *ASC* or *DESC*', 
    required: false,
    default: 'DESC',
    enum: ['ASC', 'DESC']
  })
  @IsIn(['ASC', 'DESC'])
  setOrder?: 'ASC' | 'DESC' = 'DESC';
}