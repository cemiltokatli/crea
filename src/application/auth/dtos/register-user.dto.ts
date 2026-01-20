import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsInt, IsEnum, MinLength, Min, Max } from 'class-validator';

export class RegisterUserDto {
  @ApiProperty({
    description: 'Username for the new user',
    example: 'manager1',
    minLength: 1,
    maxLength: 255,
  })
  @IsString()
  @MinLength(1)
  username: string;

  @ApiProperty({
    description: 'Password for the new user',
    example: 'password123',
    minLength: 6,
  })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({
    description: 'Age of the user',
    example: 30,
    minimum: 0,
    maximum: 150,
  })
  @IsInt()
  @Min(0)
  @Max(150)
  age: number;

  @ApiProperty({
    description: 'Role of the user',
    example: 'manager',
    enum: ['manager', 'customer'],
  })
  @IsEnum(['manager', 'customer'])
  role: string;
}
