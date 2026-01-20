import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject, UnauthorizedException } from '@nestjs/common';
import { LoginUserCommand } from '../impl/login-user.command';
import type { IUserRepository } from '../../../../domain/user/repositories/user.repository.interface';
import { PasswordHasherService } from '../../../../infrastructure/security/bcrypt/password-hasher.service';
import { JwtTokenService } from '../../../../infrastructure/security/jwt/jwt-token.service';

@CommandHandler(LoginUserCommand)
export class LoginUserHandler implements ICommandHandler<LoginUserCommand> {
  constructor(
    @Inject('IUserRepository')
    private readonly userRepository: IUserRepository,
    private readonly passwordHasher: PasswordHasherService,
    private readonly jwtTokenService: JwtTokenService,
  ) {}

  async execute(command: LoginUserCommand): Promise<any> {
    const { username, password } = command;

    // Find user by username
    const user = await this.userRepository.findByUsername(username);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Verify password
    const isPasswordValid = await this.passwordHasher.compare(
      password,
      user.password,
    );
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Generate JWT token
    const accessToken = this.jwtTokenService.generateToken(
      user.id,
      user.username,
      user.role,
    );

    return {
      access_token: accessToken,
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
        age: user.age,
      },
    };
  }
}
