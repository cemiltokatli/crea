import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { RegisterUserDto } from '../../../application/auth/dtos/register-user.dto';
import { LoginUserDto } from '../../../application/auth/dtos/login-user.dto';
import { UserResponseDto } from '../../../application/auth/dtos/user-response.dto';
import { AuthResponseDto } from '../../../application/auth/dtos/auth-response.dto';
import { RegisterUserCommand } from '../../../application/auth/commands/impl/register-user.command';
import { LoginUserCommand } from '../../../application/auth/commands/impl/login-user.command';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(private readonly commandBus: CommandBus) {}

  @Post('register')
  @ApiOperation({
    summary: 'Register new user',
    description: 'Register a new user account with manager or customer role',
  })
  @ApiResponse({
    status: 201,
    description: 'User registered successfully',
    type: UserResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid input data',
  })
  @ApiResponse({
    status: 409,
    description: 'Username already exists',
  })
  async register(@Body() dto: RegisterUserDto): Promise<UserResponseDto> {
    return this.commandBus.execute(
      new RegisterUserCommand(dto.username, dto.password, dto.age, dto.role),
    );
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Login user',
    description: 'Login with username and password to receive JWT token',
  })
  @ApiResponse({
    status: 200,
    description: 'Login successful',
    type: AuthResponseDto,
  })
  @ApiResponse({
    status: 401,
    description: 'Invalid credentials',
  })
  async login(@Body() dto: LoginUserDto): Promise<AuthResponseDto> {
    return this.commandBus.execute(
      new LoginUserCommand(dto.username, dto.password),
    );
  }
}
