import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';

import { AuthModule } from './auth/auth.module';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { PermissionsGuard } from './auth/permissions.guard';
import { RolesGuard } from './auth/roles.guard';
import { CatalogModule } from './catalog/catalog.module';
import { ContentModule } from './content/content.module';
import { LeadsModule } from './leads/leads.module';
import { AdminModule } from './modules/admin/admin.module';
import { OrdersModule } from './modules/orders/orders.module';
import { PrismaModule } from './modules/prisma/prisma.module';
import { WebhooksModule } from './modules/webhooks/webhooks.module';
import { InstallationModule } from './modules/installation/installation.module';
import { AppController } from './app.controller';

@Module({
  imports: [
    PrismaModule,
    CatalogModule,
    OrdersModule,
    InstallationModule,
    LeadsModule,
    AuthModule,
    AdminModule,
    ContentModule,
    WebhooksModule
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard
    },
    {
      provide: APP_GUARD,
      useClass: PermissionsGuard
    }
  ],
  controllers: [AppController]
})
export class AppModule {}
