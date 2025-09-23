import { IsNumber } from "class-validator";
import { FindOptionsOrderValue } from "typeorm";

export class PageDto{
  @IsNumber()
  page: number;

  @IsNumber()
  limit: number;
  
  setOrder: FindOptionsOrderValue;
}