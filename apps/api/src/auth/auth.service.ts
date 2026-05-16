import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserRole } from '@repo/database';
import bcrypt from 'bcrypt';
import { randomUUID } from 'crypto';
import { authenticator } from 'otplib';
import QRCode from 'qrcode';

import { PrismaService } from '../modules/prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { AuthRedisService } from './auth-redis.service';
import { JwtPayload } from './interfaces/jwt-payload.interface';

const ACCESS_TOKEN_TTL_SECONDS = 15 * 60;
const REFRESH_TOKEN_TTL_SECONDS = 7 * 24 * 60 * 60;
const TEMP_TOKEN_TTL_SECONDS = 2 * 60;
const INVALID_CREDENTIALS_MESSAGE = 'Invalid email or password';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly authRedisService: AuthRedisService
  ) {}

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: {
        email: dto.email
      }
    });

    if (!user || !user.isActive) {
      throw new UnauthorizedException(INVALID_CREDENTIALS_MESSAGE);
    }

    const passwordMatches = await bcrypt.compare(dto.password, user.passwordHash);
    if (!passwordMatches) {
      throw new UnauthorizedException(INVALID_CREDENTIALS_MESSAGE);
    }

    if (user.role === UserRole.ADMIN && user.totpEnabled) {
      const tempToken = randomUUID();
      await this.authRedisService.setTempToken(tempToken, user.id, TEMP_TOKEN_TTL_SECONDS);

      return {
        requiresTwoFactor: true,
        tempToken
      };
    }

    await this.authRedisService.invalidateAllRefreshTokens(user.id);
    return this.issueTokenPair(user);
  }

  async refresh(refreshToken: string) {
    let payload: JwtPayload;

    try {
      payload = await this.jwtService.verifyAsync<JwtPayload>(refreshToken, {
        secret: process.env.JWT_REFRESH_SECRET ?? process.env.JWT_SECRET ?? 'change-me-refresh'
      });
    } catch {
      throw new UnauthorizedException('Unauthorized');
    }

    if (payload.type !== 'refresh') {
      throw new UnauthorizedException('Unauthorized');
    }

    const isStored = await this.authRedisService.hasRefreshToken(payload.sub, payload.jti);
    if (!isStored) {
      throw new UnauthorizedException('Unauthorized');
    }

    const user = await this.prisma.user.findUnique({
      where: {
        id: payload.sub
      }
    });

    if (!user || !user.isActive) {
      throw new UnauthorizedException('Unauthorized');
    }

    await this.authRedisService.invalidateRefreshToken(payload.sub, payload.jti);
    return this.issueTokenPair(user);
  }

  async setupTotp(userId: number, email: string) {
    const secret = authenticator.generateSecret();
    const otpAuthUrl = authenticator.keyuri(email, 'Klimat72', secret);
    const qrCodeDataUrl = await QRCode.toDataURL(otpAuthUrl);

    return {
      secret,
      qrCodeDataUrl
    };
  }

  async confirmTotp(userId: number, secret: string, code: string) {
    const isValid = authenticator.verify({
      token: code,
      secret
    });

    if (!isValid) {
      throw new UnauthorizedException('Invalid TOTP code');
    }

    await this.prisma.user.update({
      where: {
        id: userId
      },
      data: {
        totpSecret: secret,
        totpEnabled: true
      }
    });

    return {
      success: true
    };
  }

  async verifyTotp(tempToken: string, code: string) {
    const userId = await this.authRedisService.getTempTokenUserId(tempToken);
    if (!userId) {
      throw new UnauthorizedException('Unauthorized');
    }

    const user = await this.prisma.user.findUnique({
      where: {
        id: userId
      }
    });

    if (
      !user ||
      !user.isActive ||
      user.role !== UserRole.ADMIN ||
      !user.totpEnabled ||
      !user.totpSecret
    ) {
      throw new UnauthorizedException('Unauthorized');
    }

    const isValid = authenticator.verify({
      token: code,
      secret: user.totpSecret
    });

    if (!isValid) {
      throw new UnauthorizedException('Unauthorized');
    }

    await this.authRedisService.invalidateTempToken(tempToken);
    await this.authRedisService.invalidateAllRefreshTokens(user.id);

    return this.issueTokenPair(user);
  }

  async logout(userId: number, accessToken: string, refreshToken: string) {
    let accessPayload: JwtPayload;

    try {
      accessPayload = await this.jwtService.verifyAsync<JwtPayload>(accessToken, {
        secret: process.env.JWT_SECRET ?? 'change-me'
      });
    } catch {
      throw new UnauthorizedException('Unauthorized');
    }

    const accessTtl = Math.max((accessPayload.exp ?? 0) - Math.floor(Date.now() / 1000), 0);
    if (accessTtl > 0) {
      await this.authRedisService.blockAccessToken(accessPayload.jti, accessTtl);
    }

    try {
      const refreshPayload = await this.jwtService.verifyAsync<JwtPayload>(refreshToken, {
        secret: process.env.JWT_REFRESH_SECRET ?? process.env.JWT_SECRET ?? 'change-me-refresh'
      });

      if (refreshPayload.sub === userId && refreshPayload.type === 'refresh') {
        await this.authRedisService.invalidateRefreshToken(refreshPayload.sub, refreshPayload.jti);
      }
    } catch {
      return { success: true };
    }

    return { success: true };
  }

  private async issueTokenPair(user: {
    id: number;
    email: string;
    name: string;
    role: UserRole;
    totpEnabled?: boolean;
    totpSecret?: string | null;
  }) {
    const accessJti = randomUUID();
    const refreshJti = randomUUID();

    const accessPayload: JwtPayload = {
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      type: 'access',
      jti: accessJti
    };

    const refreshPayload: JwtPayload = {
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      type: 'refresh',
      jti: refreshJti
    };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(accessPayload, {
        secret: process.env.JWT_SECRET ?? 'change-me',
        expiresIn: ACCESS_TOKEN_TTL_SECONDS
      }),
      this.jwtService.signAsync(refreshPayload, {
        secret: process.env.JWT_REFRESH_SECRET ?? process.env.JWT_SECRET ?? 'change-me-refresh',
        expiresIn: REFRESH_TOKEN_TTL_SECONDS
      })
    ]);

    await this.authRedisService.setRefreshToken(user.id, refreshJti, REFRESH_TOKEN_TTL_SECONDS);

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    };
  }
}
