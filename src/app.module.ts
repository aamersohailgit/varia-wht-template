import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HealthController } from './api/health/health.controller';
import { CommonModule } from './common/common.module';
import { DevicesModule } from './devices/devices.module';
import { LoggerMiddleware } from './logger/logger.middleware';

@Module({
  imports: [CommonModule, DevicesModule],
  controllers: [AppController, HealthController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('/devices', '/health');
  }
}
