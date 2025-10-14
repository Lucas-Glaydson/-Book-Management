import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsBoolean, IsOptional, IsEnum } from "class-validator";

export class UpdateBookDto {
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


  @ApiProperty()
  @IsOptional()
  reservedAt?: Date = new Date();

  @ApiProperty({ enum: ["available", "borrowed", "reserved"] })
  @IsEnum(["available", "borrowed", "reserved"])
  @IsOptional()
  status?: "available" | "borrowed" | "reserved";

  @ApiProperty({ enum: ["reading", "completed", "wishlist"] })
  @IsEnum(["reading", "completed", "wishlist"])
  @IsOptional()
  readingStatus?: "reading" | "completed" | "wishlist";
}
