import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Patch, 
  Param, 
  Delete, 
  ParseIntPipe,
  Query 
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { DevicesService } from './providers/devices/devices.service';
import { CreateDeviceDto } from './dto/create-device.dto';
import { UpdateDeviceDto } from './dto/update-device.dto';
import { Device } from './entities/device/device';
import { DeviceType } from './enums/device-type/device-type';
import { DeviceStatus } from './enums/device-status/device-status';
import { PaginationDto } from '../common/dto/pagination.dto';

/**
 * Controller for managing traffic management devices
 * 
 * Provides REST API endpoints for device CRUD operations,
 * status management, and specialized queries. All endpoints
 * are documented with Swagger and include proper validation.
 */
@ApiTags('devices')
@Controller('devices')
export class DevicesController {
  /**
   * Creates a new DevicesController instance
   * @param devicesService - Injected service for device operations
   */
  constructor(private readonly devicesService: DevicesService) {}

  /**
   * Creates a new device in the system
   * 
   * @param createDeviceDto - Device creation data with validation
   * @returns Newly created device instance
   */
  @Post()
  @ApiOperation({ summary: 'Create a new device' })
  @ApiResponse({ status: 201, description: 'Device created successfully' })
  public createDevice(@Body() createDeviceDto: CreateDeviceDto): Device {
    return this.devicesService.create(createDeviceDto);
  }

  /**
   * Retrieves all devices with pagination support
   * 
   * @param pagination - Pagination parameters (page, limit)
   * @returns Paginated response containing devices and metadata
   */
  @Get()
  @ApiOperation({ summary: 'Get all devices with pagination' })
  @ApiResponse({ status: 200, description: 'List of all devices' })
  public getDevices(@Query() pagination: PaginationDto) {
    return this.devicesService.findAll(pagination);
  }

  /**
   * Retrieves a single device by its unique identifier
   * 
   * @param id - Unique device identifier (validated as integer)
   * @returns Device instance or undefined if not found
   */
  @Get(':id')
  @ApiOperation({ summary: 'Get device by ID' })
  @ApiResponse({ status: 200, description: 'Device found' })
  @ApiResponse({ status: 404, description: 'Device not found' })
  public getDevice(@Param('id', ParseIntPipe) id: number): Device | undefined {
    return this.devicesService.findOne(id);
  }

  /**
   * Updates an existing device with new data
   * 
   * @param id - Unique device identifier (validated as integer)
   * @param updateDeviceDto - Device update data with validation
   * @returns Updated device instance or undefined if not found
   */
  @Patch(':id')
  @ApiOperation({ summary: 'Update device by ID' })
  @ApiResponse({ status: 200, description: 'Device updated successfully' })
  @ApiResponse({ status: 404, description: 'Device not found' })
  public updateDevice(
    @Param('id', ParseIntPipe) id: number, 
    @Body() updateDeviceDto: UpdateDeviceDto
  ): Device | undefined {
    return this.devicesService.update(id, updateDeviceDto);
  }

  /**
   * Removes a device from the system
   * 
   * @param id - Unique device identifier (validated as integer)
   * @returns True if device was removed, false if not found
   */
  @Delete(':id')
  @ApiOperation({ summary: 'Delete device by ID' })
  @ApiResponse({ status: 200, description: 'Device deleted successfully' })
  @ApiResponse({ status: 404, description: 'Device not found' })
  public removeDevice(@Param('id', ParseIntPipe) id: number): boolean {
    return this.devicesService.remove(id);
  }

  /**
   * Finds devices by their specific type
   * 
   * @param type - Device type to filter by
   * @returns Array of devices matching the specified type
   */
  @Get('type/:type')
  @ApiOperation({ summary: 'Get devices by type' })
  @ApiResponse({ status: 200, description: 'Devices found by type' })
  public getDevicesByType(@Param('type') type: DeviceType): Device[] {
    return this.devicesService.findByType(type);
  }

  /**
   * Finds devices by their current operational status
   * 
   * @param status - Device status to filter by
   * @returns Array of devices matching the specified status
   */
  @Get('status/:status')
  @ApiOperation({ summary: 'Get devices by status' })
  @ApiResponse({ status: 200, description: 'Devices found by status' })
  public getDevicesByStatus(@Param('status') status: DeviceStatus): Device[] {
    return this.devicesService.findByStatus(status);
  }

  /**
   * Searches for devices by location description
   * 
   * @param location - Location search term from query parameter
   * @returns Array of devices whose location contains the search term
   */
  @Get('location/search')
  @ApiOperation({ summary: 'Search devices by location' })
  @ApiResponse({ status: 200, description: 'Devices found by location' })
  public searchDevicesByLocation(@Query('q') location: string): Device[] {
    return this.devicesService.findByLocation(location);
  }

  /**
   * Updates the operational status of a specific device
   * 
   * @param id - Unique device identifier (validated as integer)
   * @param status - New operational status from request body
   * @returns Updated device instance or undefined if not found
   */
  @Patch(':id/status')
  @ApiOperation({ summary: 'Update device status' })
  @ApiResponse({ status: 200, description: 'Device status updated' })
  @ApiResponse({ status: 404, description: 'Device not found' })
  public updateDeviceStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body('status') status: DeviceStatus
  ): Device | undefined {
    return this.devicesService.updateStatus(id, status);
  }

  /**
   * Updates the last seen timestamp for a device
   * 
   * @param id - Unique device identifier (validated as integer)
   * @returns Updated device instance or undefined if not found
   */
  @Patch(':id/last-seen')
  @ApiOperation({ summary: 'Update device last seen timestamp' })
  @ApiResponse({ status: 200, description: 'Device last seen updated' })
  @ApiResponse({ status: 404, description: 'Device not found' })
  public updateDeviceLastSeen(@Param('id', ParseIntPipe) id: number): Device | undefined {
    return this.devicesService.updateLastSeen(id);
  }
}
