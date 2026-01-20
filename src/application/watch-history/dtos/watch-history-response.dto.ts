import { ApiProperty } from '@nestjs/swagger';

export class WatchHistoryResponseDto {
  @ApiProperty({
    description: 'Unique identifier of the watch history entry',
    example: 1,
  })
  id: number;

  @ApiProperty({
    description: 'ID of the user who watched the movie',
    example: 1,
  })
  userId: number;

  @ApiProperty({
    description: 'ID of the movie that was watched',
    example: 1,
  })
  movieId: number;

  @ApiProperty({
    description: 'ID of the session that was attended',
    example: 1,
  })
  sessionId: number;

  @ApiProperty({
    description: 'ID of the ticket that was used',
    example: 1,
  })
  ticketId: number;

  @ApiProperty({
    description: 'Date and time when the movie was watched',
    example: '2024-01-28T14:00:00.000Z',
  })
  watchedAt: Date;
}
