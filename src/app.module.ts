/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { SupabaseModule } from './supabase/supabase.module';
import { UsersModule } from './users/users.module';
import { CatalogModule } from './catalog/catalog.module';
import { OrdersModule } from './orders/orders.module';
import { ChatModule } from './chat/chat.module';
import { ReviewsModule } from './reviews/reviews.module';
import { RealtimeGateway } from './realtime/realtime.gateway';

@Module({
  imports: [SupabaseModule, UsersModule, CatalogModule, OrdersModule, ChatModule, ReviewsModule],
  providers: [RealtimeGateway],
})
export class AppModule {}
