import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsBoolean, IsOptional, IsEnum } from "class-validator";

export class FavoriteBookDto {
  @ApiProperty()
  @IsString()
  bookId: string;

  @ApiProperty()
  @IsString()
  userEmail: string;

  @ApiProperty()
  @IsBoolean()
  @IsOptional()
  isFavorite?: boolean;
}
