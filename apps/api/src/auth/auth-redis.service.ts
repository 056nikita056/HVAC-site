import { Injectable, Logger } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class AuthRedisService {
  private readonly logger = new Logger(AuthRedisService.name);
  private readonly redis = new Redis(process.env.REDIS_URL ?? 'redis://localhost:6379', {
    maxRetriesPerRequest: 1,
    enableOfflineQueue: false
  });

  async setRefreshToken(userId: number, jti: string, ttlSeconds: number) {
    await this.redis.set(this.getRefreshKey(userId, jti), String(userId), 'EX', ttlSeconds);
  }

  async hasRefreshToken(userId: number, jti: string) {
    const value = await this.redis.get(this.getRefreshKey(userId, jti));
    return value === String(userId);
  }

  async invalidateRefreshToken(userId: number, jti: string) {
    await this.redis.del(this.getRefreshKey(userId, jti));
  }

  async invalidateAllRefreshTokens(userId: number) {
    const pattern = this.getRefreshPattern(userId);
    const keys = await this.redis.keys(pattern).catch((error) => {
      this.logger.warn(`Failed to list refresh tokens for user ${userId}: ${error.message}`);
      return [];
    });

    if (keys.length > 0) {
      await this.redis.del(...keys).catch(() => undefined);
    }
  }

  async blockAccessToken(jti: string, ttlSeconds: number) {
    await this.redis.set(this.getAccessBlockKey(jti), '1', 'EX', ttlSeconds);
  }

  async isAccessTokenBlocked(jti: string) {
    const value = await this.redis.get(this.getAccessBlockKey(jti));
    return value === '1';
  }

  async setTempToken(tempToken: string, userId: number, ttlSeconds: number) {
    await this.redis.set(this.getTempTokenKey(tempToken), String(userId), 'EX', ttlSeconds);
  }

  async getTempTokenUserId(tempToken: string) {
    const value = await this.redis.get(this.getTempTokenKey(tempToken));
    return value ? Number(value) : null;
  }

  async invalidateTempToken(tempToken: string) {
    await this.redis.del(this.getTempTokenKey(tempToken));
  }

  private getRefreshKey(userId: number, jti: string) {
    return `refresh:${userId}:${jti}`;
  }

  private getRefreshPattern(userId: number) {
    return `refresh:${userId}:*`;
  }

  private getAccessBlockKey(jti: string) {
    return `access-block:${jti}`;
  }

  private getTempTokenKey(tempToken: string) {
    return `temp-2fa:${tempToken}`;
  }
}
