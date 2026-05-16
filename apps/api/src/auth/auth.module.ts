import { Global, Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ThrottlerModule, minutes } from '@nestjs/throttler';

import { PrismaModule } from '../modules/prisma/prisma.module';
import { AuthController } from './auth.controller';
import { AuthRedisService } from './auth-redis.service';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import { JwtStrategy } from './jwt.strategy';
import { RolesGuard } from './roles.guard';
import { AuthThrottlerGuard } from './throttling/auth-throttler.guard';
import { RedisThrottlerStorageService } from './throttling/redis-throttler-storage.service';

@Global()
@Module({
  imports: [
    PrismaModule,
    PassportModule,
    JwtModule.register({}),
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: minutes(15),
          limit: 5
        }
      ],
      storage: new RedisThrottlerStorageService()
    })
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    AuthRedisService,
    JwtStrategy,
    JwtAuthGuard,
    RolesGuard,
    AuthThrottlerGuard
  ],
  exports: [AuthService, AuthRedisService, JwtAuthGuard, RolesGuard]
})
export class AuthModule {}
