import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole } from '@repo/database';

import { IS_PUBLIC_KEY } from './decorators/public.decorator';

type PermissionRule = {
  methods?: string[];
  pattern: RegExp;
  forbiddenFor: UserRole[];
};

const permissionRules: PermissionRule[] = [
  {
    pattern: /^\/api\/v1\/admin\/users(?:\/|$)/,
    forbiddenFor: [UserRole.MANAGER, UserRole.CONTENT]
  },
  {
    pattern: /^\/api\/v1\/admin\/audit(?:\/|$)/,
    forbiddenFor: [UserRole.MANAGER, UserRole.CONTENT]
  },
  {
    pattern: /^\/api\/v1\/admin\/products(?:\/|$)/,
    methods: ['POST', 'DELETE'],
    forbiddenFor: [UserRole.MANAGER]
  },
  {
    pattern: /^\/api\/v1\/admin\/products(?:\/|$)/,
    methods: ['PATCH', 'PUT'],
    forbiddenFor: [UserRole.MANAGER]
  },
  {
    pattern: /^\/api\/v1\/admin\/products(?:\/|$)/,
    methods: ['POST', 'PATCH', 'PUT', 'DELETE'],
    forbiddenFor: [UserRole.CONTENT]
  },
  {
    pattern: /^\/api\/v1\/admin\/orders(?:\/|$)/,
    forbiddenFor: [UserRole.CONTENT]
  },
  {
    pattern: /^\/api\/v1\/admin\/leads(?:\/|$)/,
    forbiddenFor: [UserRole.CONTENT]
  },
  {
    pattern: /^\/api\/v1\/admin\/slots(?:\/|$)/,
    forbiddenFor: [UserRole.CONTENT]
  },
  {
    pattern: /^\/api\/v1\/admin\/customers(?:\/|$)/,
    forbiddenFor: [UserRole.CONTENT]
  }
];

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass()
    ]);

    if (isPublic) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const path = request.originalUrl?.split('?')[0] ?? request.url ?? '';

    if (!path.startsWith('/api/v1/admin/')) {
      return true;
    }

    const user = request.user as { role?: UserRole } | undefined;
    if (!user?.role) {
      return true;
    }

    if (user.role === UserRole.ADMIN) {
      return true;
    }

    const method = request.method as string;
    const matchedRule = permissionRules.find((rule) => {
      if (!rule.pattern.test(path)) {
        return false;
      }

      if (!rule.methods) {
        return true;
      }

      return rule.methods.includes(method);
    });

    if (matchedRule && matchedRule.forbiddenFor.includes(user.role)) {
      throw new ForbiddenException('Insufficient permissions');
    }

    if (user.role === UserRole.MANAGER && this.isPriceMutation(request)) {
      throw new ForbiddenException('Insufficient permissions');
    }

    return true;
  }

  private isPriceMutation(request: { body?: Record<string, unknown>; method?: string; originalUrl?: string }) {
    const path = request.originalUrl?.split('?')[0] ?? '';
    if (!/^\/api\/v1\/admin\/products(?:\/|$)/.test(path)) {
      return false;
    }

    if (!['PATCH', 'PUT'].includes(request.method ?? '')) {
      return false;
    }

    const body = request.body ?? {};
    return ['price', 'priceWithInstall', 'oldPrice'].some((field) => field in body);
  }
}

