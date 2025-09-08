import { BadRequestException, CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { META_ROLES } from 'src/auth/decorators/role-protected/role-protected.decorator';

@Injectable()
export class UserRoleGuard implements CanActivate {

  constructor(
    private readonly reflector: Reflector
  ) { }
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const validRoles: string[] = this.reflector.get(META_ROLES, context.getHandler());
    console.log("🚀 ~ UserRoleGuard ~ canActivate ~ validRoles:", validRoles)

    if (!validRoles || validRoles.length === 0) return true;
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    console.log("🚀 ~ UserRoleGuard ~ canActivate ~ userRoles:", user)

    if (!request.user) throw new BadRequestException('User not found');

    function arraysOverlap<T>(a: T[], b: T[]): boolean {
      return a.some(val => b.includes(val));
    }

    if (arraysOverlap(validRoles, user.roles)) {
      return true
    }
    throw new ForbiddenException('User does not have the required roles');
  }
}
