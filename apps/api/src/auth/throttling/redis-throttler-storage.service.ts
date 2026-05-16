import { Injectable, Logger } from '@nestjs/common';
import { ThrottlerStorage, ThrottlerStorageRecord } from '@nestjs/throttler';
import Redis from 'ioredis';

@Injectable()
export class RedisThrottlerStorageService implements ThrottlerStorage {
  private readonly logger = new Logger(RedisThrottlerStorageService.name);
  private readonly redis = new Redis(process.env.REDIS_URL ?? 'redis://localhost:6379', {
    maxRetriesPerRequest: 1,
    enableOfflineQueue: false
  });

  async increment(
    key: string,
    ttl: number,
    limit: number,
    blockDuration: number,
    throttlerName: string
  ): Promise<ThrottlerStorageRecord> {
    const hitsKey = `throttler:${throttlerName}:hits:${key}`;
    const blockKey = `throttler:${throttlerName}:block:${key}`;

    const currentBlockTtl = await this.redis.pttl(blockKey).catch(() => -1);
    if (currentBlockTtl > 0) {
      const timeToExpire = Math.max(await this.redis.pttl(hitsKey).catch(() => 0), 0);

      return {
        totalHits: limit,
        timeToExpire,
        isBlocked: true,
        timeToBlockExpire: currentBlockTtl
      };
    }

    const hits = await this.redis.incr(hitsKey).catch((error) => {
      this.logger.warn(`Redis throttler increment failed: ${error.message}`);
      return 1;
    });

    if (hits === 1) {
      await this.redis.pexpire(hitsKey, ttl).catch(() => undefined);
    }

    const timeToExpire = Math.max(await this.redis.pttl(hitsKey).catch(() => ttl), 0);

    if (hits > limit) {
      const effectiveBlockDuration = blockDuration > 0 ? blockDuration : ttl;
      await this.redis.set(blockKey, '1', 'PX', effectiveBlockDuration).catch(() => undefined);
      const timeToBlockExpire = Math.max(await this.redis.pttl(blockKey).catch(() => ttl), 0);

      return {
        totalHits: hits,
        timeToExpire,
        isBlocked: true,
        timeToBlockExpire
      };
    }

    return {
      totalHits: hits,
      timeToExpire,
      isBlocked: false,
      timeToBlockExpire: 0
    };
  }
}

