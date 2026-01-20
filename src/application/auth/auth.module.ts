import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthController } from '../../presentation/http/controllers/auth.controller';
import { RegisterUserHandler } from './commands/handlers/register-user.handler';
import { LoginUserHandler } from './commands/handlers/login-user.handler';
import { UserSchema } from '../../infrastructure/persistence/typeorm/entities/user.schema';
import { UserRepository } from '../../infrastructure/persistence/typeorm/repositories/user.repository';
import { PasswordHasherService } from '../../infrastructure/security/bcrypt/password-hasher.service';
import { JwtTokenService } from '../../infrastructure/security/jwt/jwt-token.service';
import { JwtStrategy } from '../../infrastructure/security/jwt/jwt.strategy';
import { RolesGuard } from '../../infrastructure/security/guards/roles.guard';

const CommandHandlers = [RegisterUserHandler, LoginUserHandler];

@Module({
  imports: [
    CqrsModule,
    TypeOrmModule.forFeature([UserSchema]),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET') || 'default-secret',
        signOptions: {
          expiresIn: configService.get('JWT_EXPIRATION', '1d') as '1d',
        },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    ...CommandHandlers,
    {
      provide: 'IUserRepository',
      useClass: UserRepository,
    },
    PasswordHasherService,
    JwtTokenService,
    JwtStrategy,
    RolesGuard,
  ],
  exports: [JwtStrategy, PassportModule, RolesGuard, 'IUserRepository'],
})
export class AuthModule {}
