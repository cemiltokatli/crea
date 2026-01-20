import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, Min } from 'class-validator';

export class PurchaseTicketDto {
  @ApiProperty({
    description: 'ID of the session to purchase a ticket for',
    example: 1,
  })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  sessionId: number;
}
