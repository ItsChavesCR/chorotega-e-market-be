/* eslint-disable prettier/prettier */
import { Module, Global } from '@nestjs/common';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Global()
@Module({
  providers: [
    {
      provide: 'SUPABASE',
      useFactory: (): SupabaseClient => {
        const url = process.env.SUPABASE_URL!;
        const key = process.env.SUPABASE_SERVICE_ROLE_KEY!; // server-side
        return createClient(url, key, { auth: { persistSession: false } });
      },
    },
  ],
  exports: ['SUPABASE'],
})
export class SupabaseModule {}
