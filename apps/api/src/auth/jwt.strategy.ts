import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { UserRole } from '@repo/database';
import { ExtractJwt, Strategy } from 'passport-jwt';
import type { Request } from 'express';

import { AuthRedisService } from './auth-redis.service';
import { JwtPayload } from './interfaces/jwt-payload.interface';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly authRedisService: AuthRedisService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET ?? 'change-me',
      passReqToCallback: true
    });
  }

  async validate(req: Request, payload: JwtPayload) {
    if (payload.type !== 'access') {
      throw new UnauthorizedException('Unauthorized');
    }

    const isBlocked = await this.authRedisService.isAccessTokenBlocked(payload.jti);
    if (isBlocked) {
      throw new UnauthorizedException('Unauthorized');
    }

    return {
      id: payload.sub,
      email: payload.email,
      name: payload.name,
      role: payload.role as UserRole,
      token: ExtractJwt.fromAuthHeaderAsBearerToken()(req)
    };
  }
}

