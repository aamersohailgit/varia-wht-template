import { Injectable } from '@nestjs/common';
import { CreateDeviceDto } from '../../dto/create-device.dto';
import { UpdateDeviceDto } from '../../dto/update-device.dto';
import { Device } from '../../entities/device/device';
import { DeviceType } from '../../enums/device-type/device-type';
import { DeviceStatus } from '../../enums/device-status/device-status';
import { paginate, PaginationDto } from '../../../common/dto/pagination.dto';

/**
 * Service for device CRUD operations and management
 *
 * Provides comprehensive device management functionality including
 * creation, retrieval, updates, deletion, and specialized queries.
 * Manages an in-memory collection of devices with sample data
 * for demonstration purposes.
 */
@Injectable()
export class DevicesService {
  /** Internal storage for devices */
  private devices: Device[] = [];

  /** Auto-incrementing ID generator */
  private nextId = 1;

  /**
   * Initializes the service with sample device data
   *
   * Creates initial devices including traffic controllers and cameras
   * to demonstrate the system's capabilities.
   */
  constructor() {
    // Initialize with some sample devices
    this.create({
      name: 'Traffic Light Controller 1',
      type: DeviceType.CONTROLLER,
      status: DeviceStatus.ACTIVE,
      location: 'Intersection A',
      ipAddress: '192.168.1.100',
      manufacturer: 'Yunex',
      model: 'TLC-2024',
      serialNumber: 'TL001',
      firmwareVersion: '2.1.0'
    });

    this.create({
      name: 'Traffic Camera 1',
      type: DeviceType.CAMERA,
      status: DeviceStatus.ACTIVE,
      location: 'Intersection A',
      ipAddress: '192.168.1.101',
      manufacturer: 'Yunex',
      model: 'TC-2024',
      serialNumber: 'TC001',
      firmwareVersion: '1.5.2'
    });

    // Add more sample devices for pagination testing
    for (let i = 3; i <= 25; i++) {
      this.create({
        name: `Traffic Sensor ${i}`,
        type: DeviceType.SENSOR,
        status: DeviceStatus.ACTIVE,
        location: `Intersection ${String.fromCharCode(64 + i)}`,
        ipAddress: `192.168.1.${100 + i}`,
        manufacturer: 'Yunex',
        model: `TS-2024-${i}`,
        serialNumber: `TS${i.toString().padStart(3, '0')}`,
        firmwareVersion: '1.0.0'
      });
    }
  }

  /**
   * Retrieves all devices with pagination support
   *
   * @param pagination - Pagination parameters (page, limit)
   * @returns Paginated response containing devices and metadata
   */
  public findAll(pagination: PaginationDto) {
    return paginate(this.devices, this.devices.length, pagination);
  }

  /**
   * Retrieves a single device by its unique identifier
   *
   * @param id - Unique device identifier
   * @returns Device instance or undefined if not found
   */
  public findOne(id: number): Device | undefined {
    return this.devices.find(device => device.id === id);
  }

  /**
   * Creates a new device in the system
   *
   * @param createDeviceDto - Device creation data
   * @returns Newly created device instance
   */
  public create(createDeviceDto: CreateDeviceDto): Device {
    const device = new Device({
      id: this.nextId++,
      ...createDeviceDto
    });
    this.devices.push(device);
    return device;
  }

  /**
   * Updates an existing device with new data
   *
   * @param id - Unique device identifier
   * @param updateDeviceDto - Device update data
   * @returns Updated device instance or undefined if not found
   */
  public update(id: number, updateDeviceDto: UpdateDeviceDto): Device | undefined {
    const device = this.findOne(id);
    if (device) {
      device.update(updateDeviceDto);
    }
    return device;
  }

  /**
   * Removes a device from the system
   *
   * @param id - Unique device identifier
   * @returns True if device was removed, false if not found
   */
  public remove(id: number): boolean {
    const index = this.devices.findIndex(device => device.id === id);
    if (index > -1) {
      this.devices.splice(index, 1);
      return true;
    }
    return false;
  }

  /**
   * Finds devices by their specific type
   *
   * @param type - Device type to filter by
   * @returns Array of devices matching the specified type
   */
  public findByType(type: DeviceType): Device[] {
    return this.devices.filter(device => device.type === type);
  }

  /**
   * Finds devices by their current operational status
   *
   * @param status - Device status to filter by
   * @returns Array of devices matching the specified status
   */
  public findByStatus(status: DeviceStatus): Device[] {
    return this.devices.filter(device => device.status === status);
  }

  /**
   * Searches for devices by location description
   *
   * @param location - Location search term (case-insensitive)
   * @returns Array of devices whose location contains the search term
   */
  public findByLocation(location: string): Device[] {
    return this.devices.filter(device =>
      device.location.toLowerCase().includes(location.toLowerCase())
    );
  }

  /**
   * Updates the operational status of a specific device
   *
   * @param id - Unique device identifier
   * @param status - New operational status
   * @returns Updated device instance or undefined if not found
   */
  public updateStatus(id: number, status: DeviceStatus): Device | undefined {
    const device = this.findOne(id);
    if (device) {
      device.updateStatus(status);
    }
    return device;
  }

  /**
   * Updates the last seen timestamp for a device
   *
   * @param id - Unique device identifier
   * @returns Updated device instance or undefined if not found
   */
  public updateLastSeen(id: number): Device | undefined {
    const device = this.findOne(id);
    if (device) {
      device.updateLastSeen();
    }
    return device;
  }
}
