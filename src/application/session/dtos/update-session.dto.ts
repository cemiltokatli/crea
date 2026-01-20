import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsEnum, IsDateString, Min, IsOptional } from 'class-validator';
import { TimeSlotEnum } from '../../../domain/session/value-objects/time-slot.vo';

export class UpdateSessionDto {
  @ApiPropertyOptional({
    description: 'Date of the session (YYYY-MM-DD format)',
    example: '2026-02-20',
  })
  @IsOptional()
  @IsDateString()
  date?: string;

  @ApiPropertyOptional({
    description: 'Time slot for the session',
    enum: TimeSlotEnum,
    example: '14:00-16:00',
  })
  @IsOptional()
  @IsEnum(TimeSlotEnum, {
    message: `Time slot must be one of: ${Object.values(TimeSlotEnum).join(', ')}`,
  })
  timeSlot?: string;

  @ApiPropertyOptional({
    description: 'Room number for the session',
    example: 3,
    minimum: 1,
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  roomNumber?: number;
}
