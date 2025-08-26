import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CommonModule } from './common/common.module';
import { ConfigModule } from './config/config.module';
import { WebsocketModule } from './websocket/websocket.module';
import { ApiModule } from './api/api.module';

@Module({
  imports: [CommonModule, ConfigModule, WebsocketModule, ApiModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
