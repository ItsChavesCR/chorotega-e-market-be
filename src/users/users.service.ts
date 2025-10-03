/* eslint-disable prettier/prettier */
import { Inject, Injectable } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
@Injectable()
export class UsersService {
  constructor(@Inject('SUPABASE') private sb: SupabaseClient) {}
  async me(userId: string) {
    const { data, error } = await this.sb.from('usuarios')
      .select('id,nombre,email,telefono,role,verificado,created_at').eq('id', userId).single();
    if (error) throw error;
    return data;
  }
  async setRole(userId: string, role: 'client'|'entrepreneur'|'courier'|'admin') {
    const { data, error } = await this.sb.from('usuarios').update({ role }).eq('id', userId).select().single();
    if (error) throw error;
    return data;
  }
}
