import { IsEnum, IsOptional } from 'class-validator';
import { UserRole } from '@repo/database';

import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto';

export class ListAdminUsersQueryDto extends PaginationQueryDto {
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;
}
