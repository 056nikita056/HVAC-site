import { Injectable } from '@nestjs/common';

import { CreateInstallationOrderDto } from './dto/create-installation-order.dto';
import { ListInstallationSlotsQueryDto } from './dto/list-installation-slots-query.dto';

@Injectable()
export class InstallationService {
  getSlots(query: ListInstallationSlotsQueryDto) {
    return {
      message: 'Installation slots endpoint scaffold',
      query
    };
  }

  createInstallationOrder(dto: CreateInstallationOrderDto) {
    return {
      message: 'Installation order endpoint scaffold',
      payload: dto
    };
  }
}

