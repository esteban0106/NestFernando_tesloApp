import { SetMetadata } from '@nestjs/common';

export const META_ROLES = 'roles';

export enum ValidRoles {
  admin = 'admin',
  superUser = 'super-user',
  user = 'user'
}

export const RoleProtected = (...args: ValidRoles[]) => {

  return SetMetadata(META_ROLES, args);

}
