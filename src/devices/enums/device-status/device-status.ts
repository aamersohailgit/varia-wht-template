/**
 * Enumeration of device operational statuses
 * 
 * Represents the current state of devices in the traffic management
 * system, indicating their operational readiness and health.
 */
export enum DeviceStatus {
  /** Device is fully operational and responding */
  ACTIVE = 'active',
  
  /** Device is not currently operational */
  INACTIVE = 'inactive',
  
  /** Device is under maintenance or repair */
  MAINTENANCE = 'maintenance',
  
  /** Device has encountered an error condition */
  ERROR = 'error',
  
  /** Device is not reachable or offline */
  OFFLINE = 'offline',
  
  /** Device is connected and reachable */
  ONLINE = 'online'
}
