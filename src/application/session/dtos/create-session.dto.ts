import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsEnum, IsDateString, Min } from 'class-validator';
import { TimeSlotEnum } from '../../../domain/session/value-objects/time-slot.vo';

export class CreateSessionDto {
  @ApiProperty({
    description: 'Date of the session (YYYY-MM-DD format)',
    example: '2026-02-15',
  })
  @IsDateString()
  date: string;

  @ApiProperty({
    description: 'Time slot for the session',
    enum: TimeSlotEnum,
    example: '10:00-12:00',
  })
  @IsEnum(TimeSlotEnum, {
    message: `Time slot must be one of: ${Object.values(TimeSlotEnum).join(', ')}`,
  })
  timeSlot: string;

  @ApiProperty({
    description: 'Room number for the session',
    example: 1,
    minimum: 1,
  })
  @IsInt()
  @Min(1)
  roomNumber: number;
}
