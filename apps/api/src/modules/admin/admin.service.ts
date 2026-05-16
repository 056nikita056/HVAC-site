import { Injectable } from '@nestjs/common';

import { ListAdminUsersQueryDto } from './dto/list-admin-users-query.dto';

@Injectable()
export class AdminService {
  getUsers(query: ListAdminUsersQueryDto) {
    return {
      message: 'Admin users endpoint scaffold',
      query
    };
  }
}

