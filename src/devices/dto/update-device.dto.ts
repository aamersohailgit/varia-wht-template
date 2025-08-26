import { PartialType } from '@nestjs/swagger';
import { CreateDeviceDto } from './create-device.dto';

/**
 * Data Transfer Object for updating an existing device
 * 
 * Extends CreateDeviceDto with PartialType, making all fields optional
 * for partial updates. This allows updating only specific properties
 * of a device without requiring all fields.
 */
export class UpdateDeviceDto extends PartialType(CreateDeviceDto) {}
