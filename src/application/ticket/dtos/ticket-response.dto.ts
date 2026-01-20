import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class TicketResponseDto {
  @ApiProperty({
    description: 'Unique identifier of the ticket',
    example: 1,
  })
  id: number;

  @ApiProperty({
    description: 'ID of the user who owns the ticket',
    example: 1,
  })
  userId: number;

  @ApiProperty({
    description: 'ID of the session the ticket is for',
    example: 1,
  })
  sessionId: number;

  @ApiProperty({
    description: 'Date when the ticket was purchased',
    example: '2024-01-28T12:00:00.000Z',
  })
  purchaseDate: Date;

  @ApiProperty({
    description: 'Whether the ticket has been used',
    example: false,
  })
  isUsed: boolean;

  @ApiPropertyOptional({
    description: 'Date when the ticket was used (null if not used)',
    example: null,
  })
  usedAt: Date | null;
}
