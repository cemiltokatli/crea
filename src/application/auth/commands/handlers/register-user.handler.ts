import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject, ConflictException } from '@nestjs/common';
import { RegisterUserCommand } from '../impl/register-user.command';
import type { IUserRepository } from '../../../../domain/user/repositories/user.repository.interface';
import { User } from '../../../../domain/user/entities/user.entity';
import { UserRole } from '../../../../domain/user/value-objects/user-role.vo';
import { PasswordHasherService } from '../../../../infrastructure/security/bcrypt/password-hasher.service';

@CommandHandler(RegisterUserCommand)
export class RegisterUserHandler implements ICommandHandler<RegisterUserCommand> {
  constructor(
    @Inject('IUserRepository')
    private readonly userRepository: IUserRepository,
    private readonly passwordHasher: PasswordHasherService,
  ) {}

  async execute(command: RegisterUserCommand): Promise<any> {
    const { username, password, age, role } = command;

    // Check if username already exists
    const exists = await this.userRepository.existsByUsername(username);
    if (exists) {
      throw new ConflictException('Username already exists');
    }

    // Hash password
    const hashedPassword = await this.passwordHasher.hash(password);

    // Create domain entity
    const user = User.create(username, hashedPassword, age, role as UserRole);

    // Save user
    const savedUser = await this.userRepository.save(user);

    return {
      id: savedUser.id,
      username: savedUser.username,
      age: savedUser.age,
      role: savedUser.role,
      createdAt: savedUser.createdAt,
    };
  }
}
