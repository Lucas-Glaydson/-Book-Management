import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsBoolean, IsOptional, IsEnum } from "class-validator";

export class UpdateBookDto {
  @ApiProperty()
  @IsString()
  @IsOptional()
  bookId?: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  userId?: string;

  @ApiProperty()
  @IsBoolean()
  @IsOptional()
  isFavorite?: boolean;

  @ApiProperty({ enum: ["available", "borrowed", "reserved"] })
  @IsEnum(["available", "borrowed", "reserved"])
  @IsOptional()
  status?: "available" | "borrowed" | "reserved";

  @ApiProperty({ enum: ["reading", "completed", "wishlist"] })
  @IsEnum(["reading", "completed", "wishlist"])
  @IsOptional()
  readingStatus?: "reading" | "completed" | "wishlist";
}
