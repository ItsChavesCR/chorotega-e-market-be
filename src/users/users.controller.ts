/* eslint-disable prettier/prettier */
import { Controller, Get, Req, Patch, Body, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { SupabaseJwtGuard } from 'src/auth/supabase-jwt.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';

@Controller('users')
@UseGuards(SupabaseJwtGuard, RolesGuard)
export class UsersController {
  constructor(private readonly users: UsersService) {}
  @Get('me') async me(@Req() req) { return this.users.me(req.user.id); }
  @Patch('role') @Roles('admin')
  async setRole(@Body() body:{userId:string, role:'client'|'entrepreneur'|'courier'|'admin'}) {
    return this.users.setRole(body.userId, body.role);
  }
}
