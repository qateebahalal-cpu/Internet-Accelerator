/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface NetworkMetrics {
  bandwidth: number; // in Mbps
  latency: number;  // in ms
  packetLoss: number; // percentage
  jitter: number;    // in ms
}

export interface SecurityStatus {
  activeThreats: number;
  firewallStatus: 'nominal' | 'active' | 'breach';
  encryptionLevel: 'AES-256' | 'Quantum' | 'Off';
  lastScan: string;
}

export interface OptimizationMetadata {
  mode: 'Ultra' | 'AI' | 'Gaming' | 'Streaming' | 'Balanced';
  efficiency: number;
  cpuLoad: number;
  memoryUsage: number;
}

export interface AIInsight {
  prediction: string;
  confidence: number;
  recommendedAction: string;
}

export interface SecurityScan {
  id: string;
  timestamp: string;
  status: 'passed' | 'warning' | 'alert';
  threats: string[];
  filesScanned: number;
  duration: number;
}
