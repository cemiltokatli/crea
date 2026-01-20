import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsInt, IsEnum, IsOptional, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';

export class MovieQueryDto {
  @ApiPropertyOptional({
    description: 'Filter by movie name (partial match, case-insensitive)',
    example: 'Inception',
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({
    description:
      'Filter by age restriction (shows movies with this age restriction or lower)',
    example: 13,
    minimum: 0,
    maximum: 18,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  @Max(18)
  ageRestriction?: number;

  @ApiPropertyOptional({
    description: 'Field to sort by',
    enum: ['name', 'ageRestriction', 'createdAt', 'updatedAt'],
    example: 'name',
  })
  @IsOptional()
  @IsEnum(['name', 'ageRestriction', 'createdAt', 'updatedAt'])
  sortBy?: 'name' | 'ageRestriction' | 'createdAt' | 'updatedAt';

  @ApiPropertyOptional({
    description: 'Sort order',
    enum: ['ASC', 'DESC'],
    example: 'ASC',
  })
  @IsOptional()
  @IsEnum(['ASC', 'DESC'])
  sortOrder?: 'ASC' | 'DESC';
}
