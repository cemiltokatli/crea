import { ApiProperty } from '@nestjs/swagger';

export class MovieResponseDto {
  @ApiProperty({
    description: 'Unique identifier of the movie',
    example: 1,
  })
  id: number;

  @ApiProperty({
    description: 'Name of the movie',
    example: 'Inception',
  })
  name: string;

  @ApiProperty({
    description: 'Age restriction for the movie',
    example: 13,
  })
  ageRestriction: number;

  @ApiProperty({
    description: 'Date when the movie was created',
    example: '2024-01-28T12:00:00.000Z',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Date when the movie was last updated',
    example: '2024-01-28T12:00:00.000Z',
  })
  updatedAt: Date;
}
