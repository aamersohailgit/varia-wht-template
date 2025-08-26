import { DeviceType } from '../../enums/device-type/device-type';
import { DeviceStatus } from '../../enums/device-status/device-status';

/**
 * Device entity representing a traffic management device
 * 
 * This class manages the core properties and behavior of devices
 * used in traffic management systems, including traffic lights,
 * cameras, sensors, and controllers.
 */
export class Device {
  /** Unique identifier for the device */
  id: number;
  
  /** Human-readable name of the device */
  name: string;
  
  /** Type/category of the device */
  type: DeviceType;
  
  /** Current operational status of the device */
  status: DeviceStatus;
  
  /** Physical location description of the device */
  location: string;
  
  /** IP address for network communication (optional) */
  ipAddress?: string;
  
  /** MAC address for network identification (optional) */
  macAddress?: string;
  
  /** Device manufacturer name (optional) */
  manufacturer?: string;
  
  /** Device model identifier (optional) */
  model?: string;
  
  /** Unique serial number of the device (optional) */
  serialNumber?: string;
  
  /** Current firmware version installed (optional) */
  firmwareVersion?: string;
  
  /** Timestamp when the device was created */
  createdAt: Date;
  
  /** Timestamp when the device was last updated */
  updatedAt: Date;
  
  /** Timestamp when the device was last seen/heard from (optional) */
  lastSeen?: Date;

  /**
   * Creates a new Device instance
   * @param partial - Partial device data to initialize with
   */
  constructor(partial: Partial<Device>) {
    Object.assign(this, partial);
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  /**
   * Updates device properties
   * @param data - Partial data to update
   */
  update(data: Partial<Device>): void {
    Object.assign(this, data);
    this.updatedAt = new Date();
  }

  /**
   * Updates the device status
   * @param status - New status to set
   */
  updateStatus(status: DeviceStatus): void {
    this.status = status;
    this.updatedAt = new Date();
  }

  /**
   * Updates the last seen timestamp to current time
   */
  updateLastSeen(): void {
    this.lastSeen = new Date();
    this.updatedAt = new Date();
  }
}
