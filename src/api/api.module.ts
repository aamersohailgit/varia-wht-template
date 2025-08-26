import { Module } from '@nestjs/common';
import { HealthController } from './health/health.controller';
import { DeviceService } from './providers/device/device.service';
import { DeviceController } from './controllers/device/device.controller';

@Module({
  controllers: [HealthController, DeviceController],
  providers: [DeviceService]
})
export class ApiModule {}
