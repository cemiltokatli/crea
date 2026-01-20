import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsInt,
  MinLength,
  Min,
  Max,
  MaxLength,
} from 'class-validator';

export class CreateMovieDto {
  @ApiProperty({
    description: 'Name of the movie',
    example: 'Inception',
    minLength: 1,
    maxLength: 255,
  })
  @IsString()
  @MinLength(1)
  @MaxLength(255)
  name: string;

  @ApiProperty({
    description: 'Age restriction for the movie (0-18)',
    example: 13,
    minimum: 0,
    maximum: 18,
  })
  @IsInt()
  @Min(0)
  @Max(18)
  ageRestriction: number;
}
