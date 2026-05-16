import { Injectable } from '@nestjs/common';

import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  getOrders(query: PaginationQueryDto) {
    return {
      message: 'Orders endpoint scaffold',
      query
    };
  }

  createOrder(dto: CreateOrderDto) {
    return {
      message: 'Create order endpoint scaffold',
      payload: dto
    };
  }
}

