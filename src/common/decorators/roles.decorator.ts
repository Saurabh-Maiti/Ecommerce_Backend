import { SetMetadata } from '@nestjs/common';
import { UserRoles } from '../Enums/user-roles.enum';

export const Roles = (...roles: UserRoles[]) =>
  SetMetadata('roles', roles);
