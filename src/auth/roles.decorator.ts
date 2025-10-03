/* eslint-disable prettier/prettier */
import { SetMetadata } from '@nestjs/common';
export type AppRole = 'client'|'entrepreneur'|'courier'|'admin';
export const ROLES_KEY = 'roles';
export const Roles = (...roles: AppRole[]) => SetMetadata(ROLES_KEY, roles);
