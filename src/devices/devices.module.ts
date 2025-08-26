import { Module } from '@nestjs/common';
import { DevicesController } from './devices.controller';
import { DevicesService } from './providers/devices/devices.service';

/**
 * Module for managing traffic management devices
 *
 * Provides device-related functionality including controllers,
 * services, and exports the DevicesService for use in other modules.
 * This module encapsulates all device management operations.
 */
@Module({
  controllers: [DevicesController],
  providers: [DevicesService],
  exports: [DevicesService],
})
export class DevicesModule {}
