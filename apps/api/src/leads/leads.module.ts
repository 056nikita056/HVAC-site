import { Module } from '@nestjs/common';
import { ThrottlerModule, hours } from '@nestjs/throttler';

import { PrismaModule } from '../modules/prisma/prisma.module';
import { LeadsController } from './leads.controller';
import { LeadsService } from './leads.service';
import { LeadThrottlerGuard } from './throttling/lead-throttler.guard';
import { RedisThrottlerStorageService } from './throttling/redis-throttler-storage.service';

@Module({
  imports: [
    PrismaModule,
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: hours(1),
          limit: 10
        }
      ],
      storage: new RedisThrottlerStorageService()
    })
  ],
  controllers: [LeadsController],
  providers: [LeadsService, LeadThrottlerGuard]
})
export class LeadsModule {}
