
export type Page = 'configuracion' | 'grupos' | 'registros' | 'empty';

export interface BaseAlarm {
  id: string;
  name: string;
  value: number;
  unit: string;
  baseValue: number;
  isModified: boolean;
  category: 'ALARMAS' | 'CÁMARAS' | 'TEMPERATURA' | 'COMBUSTIBLE';
}

export interface CameraEvent {
  id: string;
  name: string;
  enabled: boolean;
  time: number;
  baseTime: number;
  isModified: boolean;
}

export interface Group {
  id: string;
  name: string;
  type: 'flota' | 'camion' | 'bus';
  vehicles: number;
  sync: number;
  status: 'override' | 'base' | 'no-config';
}

export interface LogEntry {
  id: string;
  timestamp: string;
  group: string;
  category: 'ALARMAS' | 'CÁMARAS' | 'TEMPERATURA' | 'COMBUSTIBLE';
  author: string;
  authorType: 'human' | 'system';
  changeType: 'manual' | 'auto-reversion' | 'manual-reversion';
  details: string;
}

export interface ConfigState {
  speedLimit: number;
  harshBraking: number;
  suddenTurn: number;
  harshAcceleration: number;
  drivingTime: number;
  idlingTime: number;
  urbanSpeed: number;
  urbanTime: number;
  ruralSpeed: number;
  ruralTime: number;
  temp1Min: number;
  temp1Max: number;
  temp2Min: number;
  temp2Max: number;
  fuelCriticalLevel: number;
  fuelLoadDetection: number;
  fuelUnloadDetection: number;
  fuelFrequency: string;
  volume: number;
  videoOn: boolean;
  cameraEvents: {
    id: string;
    name: string;
    enabled: boolean;
    time: number;
    modified: boolean;
    base: any;
  }[];
}
