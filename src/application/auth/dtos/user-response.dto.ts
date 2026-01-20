import { ApiProperty } from '@nestjs/swagger';

export class UserResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'manager1' })
  username: string;

  @ApiProperty({ example: 30 })
  age: number;

  @ApiProperty({ example: 'manager', enum: ['manager', 'customer'] })
  role: string;
}
