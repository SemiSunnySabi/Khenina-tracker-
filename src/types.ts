/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type HardwareFormFactor = 'sole' | 'button' | 'zipper' | 'patch';

export interface ChildTracker {
  id: string;
  name: string;
  avatar: string;
  formFactor: HardwareFormFactor;
  lat: number;           // Offset coordinates for simulation (relative to center)
  lng: number;           // Offset coordinates for simulation
  battery: number;       // Peak battery life percentage
  signal: number;        // Signal strength in dBm (-30 to -120)
  status: 'safe' | 'warning' | 'critical';
  lastPing: string;
  history: Array<{ lat: number; lng: number }>;
  isPinging: boolean;
  velocity: { x: number; y: number };
  altitude?: number;     // Vertical height in meters (negative = underground, positive = high-rise)
  altitudeLabel?: string; // Human readable description e.g. "Underground subway B2"
}

export interface RFGateway {
  lat: number;
  lng: number;
  frequency: number;     // 915 MHz or 433 MHz or 868 MHz
  geofenceRadius: number; // in simulated meters
  signalFrequency: number; // Ping rate in seconds
}

export interface SafeZone {
  id: string;
  name: string;
  lat: number;
  lng: number;
  radius: number;
  isActive: boolean;
}

export interface SystemLog {
  id: string;
  timestamp: string;
  source: string;
  message: string;
  type: 'info' | 'warning' | 'critical' | 'success';
}

export interface P2PPost {
  id: string;
  author: string;
  text: string;
  timestamp: string;
  location: string;
  reactions: {
    like: number;
    love: number;
    why: number;
    eyeroll: number;
    burn: number;
    sad: number;
    indecisive: number;
    excuse: number;
    angry: number;
  };
  isVoiceNote?: boolean;
  voiceDuration?: string;
  reported: boolean;
  reporterReason?: string;
  threatLevel?: 'low' | 'medium' | 'critical';
}

