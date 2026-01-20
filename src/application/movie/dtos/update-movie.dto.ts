import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsInt,
  MinLength,
  Min,
  Max,
  MaxLength,
  IsOptional,
} from 'class-validator';

export class UpdateMovieDto {
  @ApiPropertyOptional({
    description: 'Name of the movie',
    example: 'Inception Updated',
    minLength: 1,
    maxLength: 255,
  })
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(255)
  name?: string;

  @ApiPropertyOptional({
    description: 'Age restriction for the movie (0-18)',
    example: 16,
    minimum: 0,
    maximum: 18,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(18)
  ageRestriction?: number;
}
