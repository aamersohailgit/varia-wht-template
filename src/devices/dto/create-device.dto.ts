import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsEnum, IsOptional, IsIP, IsMACAddress, IsUrl } from 'class-validator';
import { DeviceType } from '../enums/device-type/device-type';
import { DeviceStatus } from '../enums/device-status/device-status';

/**
 * Data Transfer Object for creating a new device
 * 
 * Contains all required and optional fields needed to create
 * a new device in the traffic management system.
 */
export class CreateDeviceDto {
  /** Human-readable name of the device */
  @ApiProperty({ description: 'Device name' })
  @IsString()
  name: string;

  /** Type/category of the device */
  @ApiProperty({
    description: 'Type of device',
    enum: DeviceType,
    example: DeviceType.TRAFFIC_LIGHT
  })
  @IsEnum(DeviceType)
  type: DeviceType;

  /** Current operational status of the device */
  @ApiProperty({
    description: 'Device status',
    enum: DeviceStatus,
    example: DeviceStatus.ACTIVE
  })
  @IsEnum(DeviceStatus)
  status: DeviceStatus;

  /** Physical location description of the device */
  @ApiProperty({ description: 'Device location' })
  @IsString()
  location: string;

  /** IP address for network communication */
  @ApiPropertyOptional({ description: 'Device IP address' })
  @IsOptional()
  @IsIP()
  ipAddress?: string;

  /** MAC address for network identification */
  @ApiPropertyOptional({ description: 'Device MAC address' })
  @IsOptional()
  @IsMACAddress()
  macAddress?: string;

  /** Device manufacturer name */
  @ApiPropertyOptional({ description: 'Device manufacturer' })
  @IsOptional()
  @IsString()
  manufacturer?: string;

  /** Device model identifier */
  @ApiPropertyOptional({ description: 'Device model' })
  @IsOptional()
  @IsString()
  model?: string;

  /** Unique serial number of the device */
  @ApiPropertyOptional({ description: 'Device serial number' })
  @IsOptional()
  @IsString()
  serialNumber?: string;

  /** Current firmware version installed */
  @ApiPropertyOptional({ description: 'Device firmware version' })
  @IsOptional()
  @IsString()
  firmwareVersion?: string;
}
