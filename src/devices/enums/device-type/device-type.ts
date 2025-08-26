/**
 * Enumeration of device types used in traffic management systems
 * 
 * Defines the various categories of devices that can be managed
 * through the system, each with specific functionality and purpose.
 */
export enum DeviceType {
  /** Traffic light control units */
  TRAFFIC_LIGHT = 'traffic_light',
  
  /** Surveillance and monitoring cameras */
  CAMERA = 'camera',
  
  /** Environmental and traffic sensors */
  SENSOR = 'sensor',
  
  /** Information display boards and signs */
  DISPLAY = 'display',
  
  /** Central control and management units */
  CONTROLLER = 'controller',
  
  /** Network gateway devices */
  GATEWAY = 'gateway',
  
  /** Server infrastructure */
  SERVER = 'server',
  
  /** Workstation computers */
  WORKSTATION = 'workstation'
}
