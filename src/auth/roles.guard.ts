/* eslint-disable prettier/prettier */
import { CanActivate, ExecutionContext, Injectable, ForbiddenException, Inject } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY, AppRole } from './roles.decorator';
import { SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector, @Inject('SUPABASE') private sb: SupabaseClient) {}
  async canActivate(ctx: ExecutionContext) {
    const roles = this.reflector.getAllAndOverride<AppRole[]>(ROLES_KEY, [
      ctx.getHandler(), ctx.getClass(),
    ]);
    if (!roles || roles.length === 0) return true;
    const req = ctx.switchToHttp().getRequest();
    const userId = req.user?.id;
    const { data, error } = await this.sb.from('usuarios').select('role').eq('id', userId).single();
    if (error || !data) throw new ForbiddenException('Role check failed');
    if (!roles.includes(data.role)) throw new ForbiddenException('Insufficient role');
    return true;
  }
}
