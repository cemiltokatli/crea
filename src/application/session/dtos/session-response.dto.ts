import { ApiProperty } from '@nestjs/swagger';

export class SessionResponseDto {
  @ApiProperty({
    description: 'Unique identifier of the session',
    example: 1,
  })
  id: number;

  @ApiProperty({
    description: 'ID of the movie this session belongs to',
    example: 1,
  })
  movieId: number;

  @ApiProperty({
    description: 'Date of the session',
    example: '2026-02-15',
  })
  date: Date;

  @ApiProperty({
    description: 'Time slot of the session',
    example: '10:00-12:00',
  })
  timeSlot: string;

  @ApiProperty({
    description: 'Room number for the session',
    example: 1,
  })
  roomNumber: number;

  @ApiProperty({
    description: 'Date when the session was created',
    example: '2024-01-28T12:00:00.000Z',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Date when the session was last updated',
    example: '2024-01-28T12:00:00.000Z',
  })
  updatedAt: Date;
}
