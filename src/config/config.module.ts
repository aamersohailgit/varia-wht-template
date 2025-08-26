import { Module } from '@nestjs/common';
import { AppConfigService } from './app-config/app-config.service';

@Module({
  providers: [AppConfigService]
})
export class ConfigModule {}
