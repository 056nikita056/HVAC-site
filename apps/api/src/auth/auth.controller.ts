import { Body, Controller, Post, UnauthorizedException, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { UserRole } from '@repo/database';
import { Throttle, minutes } from '@nestjs/throttler';

import { CurrentUser } from './decorators/current-user.decorator';
import { Public } from './decorators/public.decorator';
import { Roles } from './decorators/roles.decorator';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { TotpConfirmDto } from './dto/totp-confirm.dto';
import { TotpVerifyDto } from './dto/totp-verify.dto';
import { AuthService } from './auth.service';
import { AuthThrottlerGuard } from './throttling/auth-throttler.guard';

@ApiTags('admin-auth')
@Controller('admin/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('login')
  @UseGuards(AuthThrottlerGuard)
  @Throttle({ default: { limit: 5, ttl: minutes(15) } })
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Public()
  @Post('refresh')
  refresh(@Body() dto: RefreshTokenDto) {
    return this.authService.refresh(dto.refreshToken);
  }

  @Post('totp/setup')
  @Roles(UserRole.ADMIN)
  setupTotp(@CurrentUser() user: { id: number; email: string }) {
    return this.authService.setupTotp(user.id, user.email);
  }

  @Post('totp/confirm')
  @Roles(UserRole.ADMIN)
  confirmTotp(@CurrentUser() user: { id: number }, @Body() dto: TotpConfirmDto) {
    return this.authService.confirmTotp(user.id, dto.secret, dto.code);
  }

  @Public()
  @Post('totp/verify')
  verifyTotp(@Body() dto: TotpVerifyDto) {
    return this.authService.verifyTotp(dto.tempToken, dto.code);
  }

  @Post('logout')
  logout(@CurrentUser() user: { id: number; token?: string }, @Body() dto: RefreshTokenDto) {
    if (!user?.token) {
      throw new UnauthorizedException('Unauthorized');
    }

    return this.authService.logout(user.id, user.token, dto.refreshToken);
  }
}
