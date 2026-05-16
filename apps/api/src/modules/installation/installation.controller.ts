import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

import { CreateInstallationOrderDto } from './dto/create-installation-order.dto';
import { ListInstallationSlotsQueryDto } from './dto/list-installation-slots-query.dto';
import { InstallationService } from './installation.service';

@ApiTags('installation')
@Controller('installation')
export class InstallationController {
  constructor(private readonly installationService: InstallationService) {}

  @Get('slots')
  getSlots(@Query() query: ListInstallationSlotsQueryDto) {
    return this.installationService.getSlots(query);
  }

  @Post('orders')
  createInstallationOrder(@Body() dto: CreateInstallationOrderDto) {
    return this.installationService.createInstallationOrder(dto);
  }
}

